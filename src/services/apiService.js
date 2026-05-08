import { NetworkError, ServerError, handleError } from '../utils/errorHandler';

/**
 * Validates if URL is safe for server-side requests
 * @param {string} url - URL to validate
 * @returns {boolean}
 */
const isValidUrl = (url) => {
  try {
    const parsedUrl = new URL(url);
    const allowedProtocols = ['http:', 'https:'];
    const blockedHosts = ['localhost', '127.0.0.1', '0.0.0.0', '169.254.169.254'];
    
    return allowedProtocols.includes(parsedUrl.protocol) && 
           !blockedHosts.includes(parsedUrl.hostname);
  } catch {
    return false;
  }
};

export const fetchData = async (url) => {
  if (!isValidUrl(url)) {
    throw new Error('Invalid or unsafe URL provided');
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new ServerError(response.status, response.statusText);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError) {
      handleError(new NetworkError(error.message));
    } else {
      handleError(error);
    }
  }
};