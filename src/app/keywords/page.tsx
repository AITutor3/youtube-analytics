
import KeywordAnalyzer from '@/components/KeywordAnalyzer';

export default function KeywordAnalysisPage() {
    return (
        <div>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Keyword Strategy Analyzer</h1>
            <p style={{ color: '#888', marginBottom: '30px' }}>
                Analyze keyword competition and find blue ocean opportunities by comparing views vs. subscribers.
            </p>
            <KeywordAnalyzer />
        </div>
    );
}
