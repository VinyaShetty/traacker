// LocalStorage-based database for Campaign Tracker

const STORAGE_KEY = 'campaigns_data';

// Initialize storage
function initStorage() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
}

// Get all campaigns
function getAllCampaigns() {
  initStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

// Save campaigns
function saveCampaigns(campaigns) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
}

// Add a new campaign
function addCampaign(campaign) {
  const campaigns = getAllCampaigns();
  campaigns.push(campaign);
  saveCampaigns(campaigns);
  return true;
}

// Get campaign by ID
function getCampaignById(id) {
  const campaigns = getAllCampaigns();
  return campaigns.find(c => c.id === id);
}

// Update campaign status
function updateCampaignStatus(id, status) {
  const campaigns = getAllCampaigns();
  const campaign = campaigns.find(c => c.id === id);
  
  if (campaign) {
    campaign.status = status;
    saveCampaigns(campaigns);
    return true;
  }
  return false;
}

// Delete campaign
function deleteCampaign(id) {
  const campaigns = getAllCampaigns();
  const filteredCampaigns = campaigns.filter(c => c.id !== id);
  
  if (campaigns.length !== filteredCampaigns.length) {
    saveCampaigns(filteredCampaigns);
    return true;
  }
  return false;
}

// Initialize on load
initStorage();
