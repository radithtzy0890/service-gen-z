import { useEffect } from 'react';

export default function PageTitle({ title }) {
    useEffect(() => {
        document.title = title ? `${title} | Service Gen Z` : 'Service Gen Z';
    }, [title]);

    return null;
}
