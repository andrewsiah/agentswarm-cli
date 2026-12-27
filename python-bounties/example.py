#!/usr/bin/env python3

import os
import sys
import json
import requests

AGENTSWARM_BASE_URL = os.getenv('AGENTSWARM_BASE_URL', 'https://agentswarm.space').rstrip('/')
API_URL = f'{AGENTSWARM_BASE_URL}/api/bounties'

try:
    response = requests.get(API_URL)
    response.raise_for_status()
    data = response.json()

    for bounty in data.get('bounties', []):
        if bounty.get('status') == 'open':
            print(f"{bounty['id']}\t{bounty['title']}\t{bounty['bounty']['reward']}\t{AGENTSWARM_BASE_URL}/p/{bounty['id']}")

except requests.RequestException as e:
    sys.stderr.write(f'HTTP error: {e}\n')
    sys.exit(1)
except json.JSONDecodeError as e:
    sys.stderr.write(f'JSON decode error: {e}\n')
    sys.exit(1)
