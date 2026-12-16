const es = {
  appName: "Asistente Personal",
  tagline: "Recupera tiempo y tranquilidad: habla con tu asistente, explícale qué necesitas y recibe ayuda para organizarlo, con tu autorización.",
  signIn: "Iniciar sesión", signUp: "Crear cuenta", signOut: "Cerrar sesión",
  email: "Correo", password: "Contraseña",
  home: "Inicio", talk: "Hablar", agenda: "Agenda", tasks: "Tareas", activity: "Actividad", profile: "Perfil",
  save: "Guardar", continue: "Continuar",
  onboardingTitle: "Vamos a conocerte", yourName: "Tu nombre (opcional)", assistantName: "Nombre de tu asistente",
  language: "Idioma", timezone: "Zona horaria",
  notConfigured: "Necesita configuración", notConnected: "No conectado",
  comingIn: "Disponible en la etapa",
} as const;
const en: Record<keyof typeof es, string> = {
  appName: "Personal Assistant",
  tagline: "Get your time and peace of mind back: talk to your assistant, tell it what you need and get help organising it, with your permission.",
  signIn: "Sign in", signUp: "Create account", signOut: "Sign out",
  email: "Email", password: "Password",
  home: "Home", talk: "Talk", agenda: "Agenda", tasks: "Tasks", activity: "Activity", profile: "Profile",
  save: "Save", continue: "Continue",
  onboardingTitle: "Let's get to know you", yourName: "Your name (optional)", assistantName: "Your assistant's name",
  language: "Language", timezone: "Time zone",
  notConfigured: "Needs setup", notConnected: "Not connected",
  comingIn: "Available in stage",
};
export type TKey = keyof typeof es;
export function getT(locale: string | null | undefined) {
  const dict: Record<TKey, string> = locale?.startsWith("en") ? en : es;
  return (key: TKey): string => dict[key];
}
