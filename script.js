// ================== CONFIGURAÇÃO ==================

const API_KEY = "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";

const MODEL = "openai/gpt-4o-mini"; // podes mudar depois

// ================== ELEMENTOS ==================

const chat = document.getElementById("chat");

const input = document.getElementById("userInput");

const sendBtn = document.getElementById("sendBtn");

// ================== FUNÇÕES ==================

function addMessage(text, sender) {

  const div = document.createElement("div");

  div.className = `message ${sender}`;

  div.textContent = text;

  chat.appendChild(div);

  chat.scrollTop = chat.scrollHeight;

}

async function sendMessage() {

  const userText = input.value.trim();

  if (!userText) return;

  addMessage(userText, "user");

  input.value = "";

  addMessage("A pensar...", "bot");

  try {

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {

      method: "POST",

      headers: {

        "Authorization": `Bearer ${API_KEY}`,

        "Content-Type": "application/json"

      },

      body: JSON.stringify({

        model: MODEL,

        messages: [

          { role: "user", content: userText }

        ]

      })

    });

    const data = await response.json();

    chat.removeChild(chat.lastChild);

    const reply = data.choices?.[0]?.message?.content || "Erro na resposta da IA.";

    addMessage(reply, "bot");

  } catch (error) {

    chat.removeChild(chat.lastChild);

    addMessage("Erro de ligação à IA.", "bot");

  }

}

// ================== EVENTOS ==================

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {

  if (e.key === "Enter") sendMessage();

});