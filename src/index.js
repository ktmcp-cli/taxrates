import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { getConfig, setConfig, isConfigured } from './config.js';
import {
  getTaxRatesByCountry,
  getTaxRateByAddress,
  getTaxRateByCoordinates,
  getTaxRateByIP,
  validateVAT,
  getCountries,
  getAllRates,
  filterRates
} from './api.js';

const program = new Command();

// ============================================================
// Helpers
// ============================================================

function printSuccess(message) {
  console.log(chalk.green('✓') + ' ' + message);
}

function printError(message) {
  console.error(chalk.red('✗') + ' ' + message);
}

function printJson(data) {
  console.log(JSON.stringify(data, null, 2));
}

async function withSpinner(message, fn) {
  const spinner = ora(message).start();
  try {
    const result = await fn();
    spinner.stop();
    return result;
  } catch (error) {
    spinner.stop();
    throw error;
  }
}

function requireAuth() {
  if (!isConfigured()) {
    printError('API key not configured.');
    console.log('\nRun the following to configure:');
    console.log(chalk.cyan('  taxrates config set --api-key YOUR_API_KEY'));
    console.log('\nGet an API key at: https://taxrates.io/');
    process.exit(1);
  }
}

// ============================================================
// Program metadata
// ============================================================

program
  .name('taxrates')
  .description(chalk.bold('Taxrates CLI') + ' - Global tax rates and VAT validation')
  .version('1.0.0');

// ============================================================
// CONFIG
// ============================================================

const configCmd = program.command('config').description('Manage CLI configuration');

configCmd
  .command('set')
  .description('Set configuration values')
  .option('--api-key <key>', 'Taxrates.io API key')
  .option('--base-url <url>', 'API base URL')
  .action((options) => {
    if (options.apiKey) {
      setConfig('apiKey', options.apiKey);
      printSuccess('API key set');
    }
    if (options.baseUrl) {
      setConfig('baseUrl', options.baseUrl);
      printSuccess('Base URL set');
    }
    if (!options.apiKey && !options.baseUrl) {
      printError('No options provided. Use --api-key or --base-url');
    }
  });

configCmd
  .command('show')
  .description('Show current configuration')
  .action(() => {
    const apiKey = getConfig('apiKey');
    const baseUrl = getConfig('baseUrl');
    console.log(chalk.bold('\nTaxrates CLI Configuration\n'));
    console.log('API Key:  ', apiKey ? chalk.green(apiKey.substring(0, 6) + '...') : chalk.red('not set'));
    console.log('Base URL: ', chalk.cyan(baseUrl));
    console.log('');
  });

// ============================================================
// COUNTRY
// ============================================================

program
  .command('country <code>')
  .description('Get tax rates for a country (e.g., US, GB, DE)')
  .option('--json', 'Output as JSON')
  .action(async (code, options) => {
    requireAuth();

    try {
      const data = await withSpinner(`Fetching tax rates for ${code.toUpperCase()}...`, () =>
        getTaxRatesByCountry(code)
      );

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold(`\nTax Rates — ${chalk.cyan(code.toUpperCase())}\n`));
      console.log('Country:       ', data.country_name || code.toUpperCase());
      console.log('Standard Rate: ', chalk.green(data.standard_rate || 'N/A'));
      console.log('Reduced Rates: ', data.reduced_rates ? JSON.stringify(data.reduced_rates) : 'N/A');
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// TAX BY LOCATION
// ============================================================

const taxCmd = program.command('tax').description('Get tax rate by location');

taxCmd
  .command('address <address>')
  .description('Get tax rate by address')
  .option('--json', 'Output as JSON')
  .action(async (address, options) => {
    requireAuth();

    try {
      const data = await withSpinner(`Looking up tax rate for address...`, () =>
        getTaxRateByAddress(address)
      );

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nTax Rate by Address\n'));
      console.log('Address:   ', chalk.cyan(address));
      console.log('Rate:      ', chalk.green(data.rate || 'N/A'));
      console.log('Country:   ', data.country || 'N/A');
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

taxCmd
  .command('coords <lat> <lng>')
  .description('Get tax rate by coordinates')
  .option('--json', 'Output as JSON')
  .action(async (lat, lng, options) => {
    requireAuth();

    try {
      const data = await withSpinner(`Looking up tax rate for coordinates...`, () =>
        getTaxRateByCoordinates(lat, lng)
      );

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nTax Rate by Coordinates\n'));
      console.log('Location:  ', chalk.cyan(`${lat}, ${lng}`));
      console.log('Rate:      ', chalk.green(data.rate || 'N/A'));
      console.log('Country:   ', data.country || 'N/A');
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

taxCmd
  .command('ip <ip>')
  .description('Get tax rate by IP address')
  .option('--json', 'Output as JSON')
  .action(async (ip, options) => {
    requireAuth();

    try {
      const data = await withSpinner(`Looking up tax rate for IP ${ip}...`, () =>
        getTaxRateByIP(ip)
      );

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nTax Rate by IP\n'));
      console.log('IP:        ', chalk.cyan(ip));
      console.log('Rate:      ', chalk.green(data.rate || 'N/A'));
      console.log('Country:   ', data.country || 'N/A');
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// VAT
// ============================================================

program
  .command('vat <number>')
  .description('Validate a VAT number')
  .option('--json', 'Output as JSON')
  .action(async (number, options) => {
    requireAuth();

    try {
      const data = await withSpinner(`Validating VAT number ${number}...`, () =>
        validateVAT(number)
      );

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nVAT Validation\n'));
      console.log('VAT Number: ', chalk.cyan(number));
      console.log('Valid:      ', data.valid ? chalk.green('Yes') : chalk.red('No'));
      console.log('Company:    ', data.company_name || 'N/A');
      console.log('Country:    ', data.country || 'N/A');
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// COUNTRIES
// ============================================================

program
  .command('countries')
  .description('List all supported countries')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    requireAuth();

    try {
      const data = await withSpinner('Fetching countries...', () => getCountries());

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nSupported Countries\n'));
      if (Array.isArray(data)) {
        data.forEach((country) => {
          console.log(`${chalk.cyan(country.code)} - ${country.name}`);
        });
      }
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// RATES
// ============================================================

program
  .command('rates')
  .description('Get all tax rates')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    requireAuth();

    try {
      const data = await withSpinner('Fetching all tax rates...', () => getAllRates());

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nAll Tax Rates\n'));
      if (data && typeof data === 'object') {
        Object.entries(data).forEach(([country, rate]) => {
          console.log(`${chalk.cyan(country)}: ${rate}%`);
        });
      }
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// Parse
// ============================================================

program.parse(process.argv);

if (process.argv.length <= 2) {
  program.help();
}
