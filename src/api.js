import axios from 'axios';
import { getConfig } from './config.js';

function getBaseURL() {
  return getConfig('baseUrl') || 'https://api.taxrates.io';
}

function getApiKey() {
  const apiKey = getConfig('apiKey');
  if (!apiKey) {
    throw new Error('API key not configured. Run: taxrates config set --api-key YOUR_KEY');
  }
  return apiKey;
}

async function request(endpoint, params = {}) {
  const baseURL = getBaseURL();
  const apiKey = getApiKey();

  try {
    const response = await axios.get(`${baseURL}${endpoint}`, {
      params: {
        api_key: apiKey,
        ...params
      }
    });
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw new Error(`API Error: ${JSON.stringify(error.response.data)}`);
    }
    throw new Error(`Request failed: ${error.message}`);
  }
}

/**
 * Get tax rates for a country
 */
export async function getTaxRatesByCountry(countryCode) {
  return await request(`/api/v1/countries/${countryCode.toUpperCase()}`);
}

/**
 * Get tax rate by address
 */
export async function getTaxRateByAddress(address) {
  return await request('/api/v1/tax', { address });
}

/**
 * Get tax rate by coordinates
 */
export async function getTaxRateByCoordinates(lat, lng) {
  return await request('/api/v1/tax', { lat, lng });
}

/**
 * Get tax rate by IP address
 */
export async function getTaxRateByIP(ip) {
  return await request('/api/v1/tax', { ip });
}

/**
 * Validate VAT number
 */
export async function validateVAT(vatNumber) {
  return await request('/api/v1/vat/validate', { vat_number: vatNumber });
}

/**
 * Get all countries
 */
export async function getCountries() {
  return await request('/api/v1/countries');
}

/**
 * Get tax rates for all countries
 */
export async function getAllRates() {
  return await request('/api/v1/rates');
}

/**
 * Filter tax rates
 */
export async function filterRates(filters = {}) {
  return await request('/api/v1/filter', filters);
}
