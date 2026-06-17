import Vapi from '@vapi-ai/web';

let vapiInstance: Vapi | null = null;

export function getVapi(): Vapi {
  const apiKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
  if (!apiKey) {
    throw new Error('VITE_VAPI_PUBLIC_KEY is not set in environment variables.');
  }

  if (!vapiInstance) {
    vapiInstance = new Vapi(apiKey);
  }

  return vapiInstance;
}

export function getAssistantId(): string {
  const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;
  if (!assistantId) {
    throw new Error('VITE_VAPI_ASSISTANT_ID is not set in environment variables.');
  }
  return assistantId;
}
