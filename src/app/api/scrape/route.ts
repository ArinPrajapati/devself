import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'URL is required' }, { status: 400 });
  }

  try {
    // Validate URL
    new URL(url);
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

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

    return NextResponse.json({
      title: title || url,
      description: description || '',
    });
  } catch (error) {
    console.error('Scraping error:', error);
    
    // Fallback response
    try {
      const urlObj = new URL(url);
      return NextResponse.json({
        title: urlObj.hostname,
        description: '',
      });
    } catch {
      return NextResponse.json({
        title: url,
        description: '',
      });
    }
  }
}
