import React from 'react';
import Script from 'next/script';

interface SearchDominanceProps {
  pageTitle: string;
  primaryKeywords: string[];
  location: string;
  businessType: string;
  skipSchema?: boolean;
}

export default function SearchDominance2026({
  primaryKeywords,
  location,
  businessType,
  skipSchema = false
}: SearchDominanceProps) {
  // Skip schema if UnifiedSchema is already present to prevent duplicates
  if (skipSchema) {
    return null;
  }

  // Enhanced schema for 2026 search dominance
  const dominanceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      // Enhanced website schema
      {
        '@type': 'WebSite',
        '@id': 'https://justlegalsolutions.org#website',
        'url': 'https://justlegalsolutions.org',
        'name': 'Just Legal Solutions',
        'description': `Professional ${businessType} in ${location} - Same Day Service Available`,
        
        // Publisher information
        'publisher': {
          '@id': 'https://justlegalsolutions.org#organization'
        }
      },
      
      // Professional service schema with 2026 enhancements
      {
        '@type': 'Service',
        '@id': 'https://justlegalsolutions.org#service',
        'name': businessType,
        'description': `Leading ${businessType} provider in ${location} with same-day availability and professional excellence.`,
        
        // Service provider with address
        'provider': {
          '@type': 'LocalBusiness',
          '@id': 'https://justlegalsolutions.org/#organization',
          'name': 'Just Legal Solutions',
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': '564 E 138th PL',
            'addressLocality': 'Glenpool',
            'addressRegion': 'OK',
            'postalCode': '74033',
            'addressCountry': {
              '@type': 'Country',
              'name': 'US'
            }
          }
        },
        
        // Service area - all of Oklahoma
        'areaServed': {
          '@type': 'State',
          'name': 'Oklahoma',
          'containedInPlace': {
            '@type': 'Country',
            'name': 'United States'
          }
        },
        
        // Enhanced service offerings
        'serviceType': primaryKeywords,
        'category': 'Legal Services',
        
        // Availability information
        'hoursAvailable': {
          '@type': 'OpeningHoursSpecification',
          'description': '24/7 Emergency Service Available'
        }
      }
    ]
  };

  return (
    <Script
      id="search-dominance-2026"
      type="application/ld+json" 
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dominanceSchema) }}
    />
  );
}