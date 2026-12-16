const currencyFormatter = new Intl.NumberFormat( 
                        // Intl here is like built-in 
                        // JavaScript Internationalization API
                        // that is used to change number's format,
                        // values, dates, etc...
    'en-IE',
    {
        style: 'currency',
        currency: 'EUR'
    }
);

// ABOUT Internationalization(i18n) and Localization(l10n)
// Internationalization(i18n) - prepears software to support different
// languages, values, region formats
// Localization(l10n) - is just adaptation of an app to a certain language
// or region

export function formatCurrency(amount: number): string {
    return currencyFormatter.format(amount / 100);
}

const dateFormatter = new Intl.DateTimeFormat(
    'en-GB',
    {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
    }
);

export function formatDate(date: string): string {
    return dateFormatter.format(new Date(date));
}