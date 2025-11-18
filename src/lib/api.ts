// Configuration de l'API pour MAMP
// MAMP utilise le port 8888 par défaut pour Apache
const API_BASE_URL = 'http://localhost:8888/frui-legume-shop-main/api';

// Types pour les réponses API
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

interface User {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}

// Fonction utilitaire pour les appels API
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}/${endpoint}`;
    console.log('Appel API vers:', url);
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    // Vérifier si la réponse est OK avant de parser le JSON
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Erreur HTTP:', response.status, errorText);
      throw new Error(`Erreur HTTP ${response.status}: ${errorText || 'Erreur serveur'}`);
    }

    const data: ApiResponse<T> = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Une erreur est survenue');
    }

    return data;
  } catch (error) {
    console.error('Erreur API:', error);
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Impossible de se connecter au serveur. Vérifiez que MAMP est démarré (Apache et MySQL) et que le projet est dans le dossier htdocs.');
    }
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Erreur de connexion au serveur');
  }
}

// Fonction pour l'inscription
export async function register(data: RegisterData): Promise<User> {
  const response = await apiCall<User>('register.php', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (!response.data) {
    throw new Error('Aucune donnée reçue');
  }

  return response.data;
}

// Fonction pour la connexion
export async function login(data: LoginData): Promise<User> {
  const response = await apiCall<User>('login.php', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (!response.data) {
    throw new Error('Aucune donnée reçue');
  }

  return response.data;
}

