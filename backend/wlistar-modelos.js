require('dotenv').config();

async function listarModelos() {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new Error('GROQ_API_KEY não configurada.');
    }

    const response = await fetch(
      'https://api.groq.com/openai/v1/models',
      {
        headers: {
          Authorization: `Bearer ${apiKey}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(
        `Erro HTTP ${response.status}: ${await response.text()}`
      );
    }

    const data = await response.json();

    console.log('\n🤖 MODELOS DISPONÍVEIS:\n');

    data.data.forEach(model => {
      console.log(`✅ ${model.id}`);
    });

  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
}

listarModelos();