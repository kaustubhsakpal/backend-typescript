import config from '../config/config.ai.js' 
import { ChatGoogle } from '@langchain/google'
import {ChatMistralAI} from '@langchain/mistralai'
import { ChatCohere } from '@langchain/cohere'

const google= new ChatGoogle({
    apiKey:config.GOOGLE_API_KEY,
    model:"gemini-2.5-flash"
})

const mistral = new ChatMistralAI({
    apiKey:config.MISTRAL_API_KEY,
    model:"mistral-medium-latest",
    temperature: 0
})

const chore = new ChatCohere({
    apiKey:config.COHERE_API_KEY,
    model:"command-a-03-2025",
    temperature:0
})
