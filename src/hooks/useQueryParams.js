/**
 * Custom hook to extract URL query parameters
 * Reads 'to' and 'from' params with fallback values
 */
import { useMemo } from 'react';

export const useQueryParams = () => {
    const params = useMemo(() => {
        // Get query string from URL
        const searchParams = new URLSearchParams(window.location.search);

        // Extract 'to' parameter (receiver name)
        const receiverName = searchParams.get('to') || 'Guest';

        // Extract 'from' parameter (sender name)
        const senderName = searchParams.get('from') || 'Subhajit';

        return {
            receiverName: decodeURIComponent(receiverName),
            senderName: decodeURIComponent(senderName),
        };
    }, []);

    return params;
};
