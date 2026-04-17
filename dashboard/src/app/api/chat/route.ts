import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const { messages, model: requestedModel = 'llama3.2:1b' } = await req.json();

        // 1. Fetch current production context from Supabase
        const { data: stations } = await supabase.from('station_defect_summary').select('*');
        const { data: recentEvents } = await supabase.from('machine_events').select('*').order('timestamp', { ascending: false }).limit(5);

        // 2. Determine best model (Prioritize llama3.2:1b for stability if requested is missing)
        let finalModel = requestedModel;
        try {
            const tagsResponse = await fetch('http://127.0.0.1:11434/api/tags');
            const tagsData = await tagsResponse.json();
            const installedModels = tagsData.models?.map((m: any) => m.name) || [];

            // If requested model isn't there, look for a lightweight stable one first
            if (!installedModels.includes(requestedModel)) {
                const lightModel = installedModels.find((m: string) => m.includes('3.2') || m.includes('1b'));
                finalModel = lightModel || installedModels[0] || requestedModel;
            }
        } catch (e) {
            console.error('Ollama list fetch failed');
        }

        // 3. Summarize Data Context (Prevent Context Overflow/Crash)
        const stationContext = (stations || [])
            .map(s => `Station ${s.station}: Defect Rate ${(s.avg_defect_rate * 100).toFixed(1)}% (Count: ${s.total_defective})`)
            .join('\n');

        const eventContext = (recentEvents || [])
            .map(e => `[${e.event_type}] ${e.station}: ${e.notes}`)
            .join('\n');

        const systemPrompt = `
      You are the Tessila Operational Intelligence AI. 
      Analyze manufacturing data and provide high-confidence decisions.
      
      PRODUCTION SUMMARY:
      ${stationContext}
      
      RECENT EVENTS:
      ${eventContext}
      
      INSTRUCTIONS:
      - Start with a <thinking> section analyzing context.
      - Identify the biggest bottleneck.
      - Provide a "DECISION" section with action plan.
      - Be concise and industrial.
    `;

        // 4. Call local Ollama
        console.log(`[AI SERVICE] Invoking model: ${finalModel}`);
        const cleanMessages = messages.map((m: any) => ({
            role: m.role,
            content: String(m.content)
        })).filter((m: any) => ['user', 'assistant', 'system'].includes(m.role));

        const response = await fetch('http://127.0.0.1:11434/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: finalModel,
                messages: [{ role: 'system', content: systemPrompt }, ...cleanMessages],
                stream: false,
                options: {
                    num_ctx: 2048, // Limit context to stay safe
                    temperature: 0.3
                }
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Ollama Error:', errorText);
            throw new Error(`Ollama Crashed [${response.status}]: ${errorText}`);
        }

        const data = await response.json();
        return NextResponse.json(data.message);

    } catch (error: any) {
        console.error('Chat API Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
