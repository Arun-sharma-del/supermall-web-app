

const SUPABASE_URL = 'https://hwbspcytqkhmqimfwpjb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3YnNwY3l0cWtobXFpbWZ3cGpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzNDM5MTEsImV4cCI6MjA4MDkxOTkxMX0.xVzMKSG_7llqLJxqJ2YeWoOwfeX34XhCS7Jhnb8EQXQ';


const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const config = {
  supabaseUrl: SUPABASE_URL,
  supabaseKey: SUPABASE_ANON_KEY,
  appName: 'SuperMall',
  appVersion: '1.0.0',
  appDescription: 'Manage Shop\'s Offer, Products & Location'
};

async function checkAuth() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  } catch (error) {
    console.error('Error checking auth:', error);
    return null;
  }
}


async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
}

// Sign out user
async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    
    // Redirect to login page
    window.location.href = 'login.html';
    return { success: true };
  } catch (error) {
    console.error('Error signing out:', error);
    return { success: false, error: error.message };
  }
}

// Check if Supabase is properly configured
function checkSupabaseConfig() {
  if (SUPABASE_URL === 'https://your-project-id.supabase.co' || 
      SUPABASE_ANON_KEY === 'your-anon-key-here') {
    console.error('⚠️ SUPABASE NOT CONFIGURED!');
    console.error('Please edit js/config.js and add your Supabase credentials');
    return false;
  }
  return true;
}


if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    if (!checkSupabaseConfig()) {
      // Show warning to user
      const warning = document.createElement('div');
      warning.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: #e74c3c;
        color: white;
        padding: 1rem;
        text-align: center;
        z-index: 99999;
        font-weight: bold;
      `;
      warning.innerHTML = '⚠️ Supabase not configured! Please edit js/config.js';
      document.body.insertBefore(warning, document.body.firstChild);
    }
  });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    supabase, 
    config, 
    checkAuth, 
    getCurrentUser, 
    signOut,
    checkSupabaseConfig
  };
}