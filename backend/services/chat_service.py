import os
import httpx
import logging
from pathlib import Path

# Configuration du logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def load_environment():
    """Charge les variables d'environnement de manière robuste"""
    
    # Chercher le fichier .env à différents endroits
    possible_paths = [
        Path.cwd() / '.env',  # Dossier courant
        Path(__file__).parent.parent / '.env',  # backend/../.env
        Path(__file__).parent / '.env',  # backend/services/.env
        Path.home() / 'prediction-path' / '.env',  # Chemin absolu
    ]
    
    env_file = None
    for path in possible_paths:
        if path.exists():
            env_file = path
            logger.info(f"📁 Fichier .env trouvé: {path}")
            break
    
    if not env_file:
        logger.error("❌ Aucun fichier .env trouvé!")
        return False
    
    # Lire le fichier en gérant tous les encodages
    encodings_to_try = ['utf-8-sig', 'utf-8', 'latin-1', 'cp1252']
    
    for encoding in encodings_to_try:
        try:
            with open(env_file, 'r', encoding=encoding) as f:
                content = f.read()
                
            # Nettoyer le contenu
            content = content.replace('\ufeff', '')  # Enlever BOM
            lines = content.split('\n')
            
            # Traiter chaque ligne
            for line in lines:
                line = line.strip()
                if line and not line.startswith('#'):
                    if '=' in line:
                        key, value = line.split('=', 1)
                        key = key.strip()
                        value = value.strip().strip('"').strip("'")
                        os.environ[key] = value
                        if key == 'AI_API_KEY':
                            logger.info(f"✅ Clé API chargée: {value[:10]}...")
            
            logger.info(f"✅ Fichier .env chargé avec encodage: {encoding}")
            return True
            
        except Exception as e:
            logger.debug(f"❌ Échec avec encodage {encoding}: {e}")
            continue
    
    logger.error("❌ Impossible de charger le fichier .env")
    return False

# Charger l'environnement
load_environment()

class ChatService:
    def __init__(self):
        self.api_key = os.getenv("AI_API_KEY")
        self.api_url = os.getenv("AI_API_URL", "https://api.groq.com/openai/v1/chat/completions")
        self.model = os.getenv("AI_MODEL", "llama3-8b-8192")
        
        if self.api_key:
            logger.info(f"✅ Service de chat initialisé avec clé: {self.api_key[:10]}...")
            logger.info(f"   URL: {self.api_url}")
            logger.info(f"   Modèle: {self.model}")
        else:
            logger.error("❌ Service de chat initialisé SANS clé API!")

    async def send_message(self, message: str, history: list = None) -> str:
        """Envoie un message à l'API Groq avec historique de conversation"""
        
        # Recharger si nécessaire
        if not self.api_key:
            load_environment()
            self.api_key = os.getenv("AI_API_KEY")
            self.api_url = os.getenv("AI_API_URL", self.api_url)
            self.model = os.getenv("AI_MODEL", self.model)
        
        if not self.api_key:
            error_msg = "❌ Clé API non configurée. Vérifiez votre fichier .env"
            logger.error(error_msg)
            return "Désolé, le service de chat n'est pas correctement configuré. Veuillez contacter l'administrateur."
        
        try:
            logger.info(f"📤 Envoi message à Groq: {message[:50]}...")
            logger.info(f"📊 Historique: {len(history or [])} messages précédents")
            
            # Construire la liste des messages
            messages = []
            
            # Ajouter le message système
            messages.append({
                "role": "system",
                "content": "Tu es un assistant IA amical et compétent spécialisé en orientation carrière et éducation. Réponds en français de manière conversationnelle et utile."
            })
            
            # Ajouter l'historique si présent
            if history:
                for msg in history:
                    messages.append({
                        "role": msg.get("role", "user"),
                        "content": msg.get("content", "")
                    })
            
            # Ajouter le message courant
            messages.append({
                "role": "user",
                "content": message
            })
            
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    self.api_url,
                    headers={
                        "Authorization": f"Bearer {self.api_key}",
                        "Content-Type": "application/json"
                    },
                    json={
                        "model": self.model,
                        "messages": messages,
                        "temperature": 0.7,
                        "max_tokens": 1024
                    }
                )
                
                logger.info(f"📥 Réponse reçue avec statut: {response.status_code}")
                
                if response.status_code == 200:
                    data = response.json()
                    reply = data["choices"][0]["message"]["content"]
                    logger.info(f"✅ Réponse: {reply[:50]}...")
                    return reply
                else:
                    error_text = response.text
                    logger.error(f"❌ Erreur API {response.status_code}: {error_text}")
                    
                    if response.status_code == 401:
                        return "Erreur d'authentification API. Vérifiez votre clé API."
                    elif response.status_code == 400:
                        return f"Erreur de requête (400): {error_text[:200]}"
                    else:
                        return f"Désolé, l'API a retourné une erreur: {response.status_code} - {error_text[:100]}"
                        
        except httpx.TimeoutException:
            logger.error("❌ Timeout de l'API")
            return "Désolé, le service a mis trop de temps à répondre."
        except Exception as e:
            logger.error(f"❌ Exception: {str(e)}")
            return f"Désolé, une erreur est survenue: {str(e)}"

# Créer l'instance globale
try:
    chat_service = ChatService()
    logger.info("🚀 Service de chat prêt!")
except Exception as e:
    logger.error(f"❌ Erreur lors de l'initialisation: {e}")
    chat_service = None