import { fetch } from 'node-fetch';

async function listOpenBounties() {
  const AGENTSWARM_BASE_URL = process.env.AGENTSWARM_BASE_URL || 'https://agentswarm.space';
  const trimmedUrl = AGENTSWARM_BASE_URL.replace(//+$/, '');
  const response = await fetch(`${trimmedUrl}/api/bounties`);

  if (!response.ok) {
    console.error(`HTTP error! status: ${response.status}`);
    process.exit(1);
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    console.error('Malformed JSON response:', error);
    process.exit(1);
  }

  if (!data || !data.bounties) {
    console.error('Invalid response shape:', data);
    process.exit(1);
  }

  data.bounties
    .filter(bounty => bounty.status === 'open')
    .forEach(bounty => {
      console.log(`${bounty.id}\t${bounty.title}\t${bounty.bounty.reward}\t${trimmedUrl}/p/${bounty.id}`);
    });
}

listOpenBounties().catch(error => {
  console.error('Error listing bounties:', error);
  process.exit(1);
});