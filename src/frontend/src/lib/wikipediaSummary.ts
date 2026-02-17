export interface WikipediaSummaryResult {
  success: boolean;
  text: string;
}

export async function fetchWikipediaSummary(query: string): Promise<WikipediaSummaryResult> {
  const encodedQuery = encodeURIComponent(query);
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodedQuery}`;

  try {
    const response = await fetch(url);

    if (response.status === 200) {
      const data = await response.json();
      const extract = data.extract;

      if (extract && extract.trim()) {
        return {
          success: true,
          text: extract,
        };
      } else {
        return {
          success: true,
          text: "Knowledge found, but summary is empty.",
        };
      }
    } else {
      // Non-200 response - check for greeting
      const lowerQuery = query.toLowerCase();
      if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
        return {
          success: false,
          text: "Hello! I am your Privacy AI. Ask me anything about school, science, or history.",
        };
      }
      
      return {
        success: false,
        text: `I've searched my local and global records for '${query}'. Please be more specific so I can give you the best school-related answer!`,
      };
    }
  } catch (error) {
    return {
      success: false,
      text: "I'm offline. Please check your internet to access the knowledge base.",
    };
  }
}
