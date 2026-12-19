const askServer = async (question) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 21000);
    try {
        const response = await fetch('/api/openrouter.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({ question })
        });
        if (!response.ok) throw new Error('Service indisponible');
        const data = await response.json();
        if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Réponse vide');
        return data.answer.trim();
    } finally {
        clearTimeout(timer);
    }
};
export const getOpenRouterResponse = askServer;
