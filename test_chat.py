import requests
import time

time.sleep(3)

print('=== Test Chat IA Groq ===')
payload = {
    'message': 'Coucou! Tu peux me parler des carrières en tech?',
    'history': []
}
try:
    response = requests.post('http://localhost:8000/api/chat', json=payload, timeout=20)
    print(f'Status: {response.status_code}')
    result = response.json()
    if 'error' in result and result['error']:
        print(f'Erreur: {result["error"][:100]}')
    else:
        resp = result['response']
        print(f'\nReponse IA:\n{resp}')
except Exception as e:
    print(f'Exception: {str(e)}')
