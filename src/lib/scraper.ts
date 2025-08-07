// Metadata scraper utility
// This is used by the API route at /api/scrape

export interface ScrapedMetadata {
  title: string;
  description: string;
}

export async function scrapeMetadata(url: string): Promise<ScrapedMetadata> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const html = await response.text();
    
    // Extract title
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    let title = titleMatch ? titleMatch[1].trim() : '';
    
    // Clean up title
    title = title.replace(/\s+/g, ' ').trim();
    
    // Extract description from meta tags
    let description = '';
    
    // Try og:description first
    const ogDescMatch = html.match(/<meta[^>]*property=["\']og:description["\'][^>]*content=["\']([^"\']*)["\'][^>]*>/i);
    if (ogDescMatch) {
      description = ogDescMatch[1];
    } else {
      // Try regular description meta tag
      const descMatch = html.match(/<meta[^>]*name=["\']description["\'][^>]*content=["\']([^"\']*)["\'][^>]*>/i);
      if (descMatch) {
        description = descMatch[1];
      }
    }
    
    // Clean up description
    description = description.replace(/\s+/g, ' ').trim();
    
    // Fallback to URL if no title found
    if (!title) {
      try {
        const urlObj = new URL(url);
        title = urlObj.hostname;
      } catch {
        title = url;
      }
    }

    return {
      title: title || url,
      description: description || '',
    };
  } catch (error) {
    console.error('Metadata scrape failed', error);
    
    // Fallback response
    try {
      const urlObj = new URL(url);
      return {
        title: urlObj.hostname,
        description: '',
      };
    } catch {
      return {
        title: url,
        description: '',
      };
    }
  }
}