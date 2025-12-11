import ChannelAnalyzer from '@/components/ChannelAnalyzer';

export default function AnalyzePage() {
    return (
        <div>
            <h2 style={{ marginBottom: '20px' }}>📊 Channel Analysis</h2>
            <p style={{ color: '#888', marginBottom: '30px' }}>Select a channel to analyze the secret behind its most popular recent videos.</p>
            <ChannelAnalyzer />
        </div>
    );
}
