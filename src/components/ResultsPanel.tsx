import { VisionCostResult } from '../logic/visionCostCalculations';

interface ResultsPanelProps {
    result: VisionCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.outOfPocketHigh <= 300 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Out-of-Pocket Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}
            </div>
            <div className="hero-label">your estimated vision care cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.examCostLow)} – {formatCurrency(result.examCostHigh)}</div>
                    <div className="stat-label">Exam Cost</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.eyewearCostLow)} – {formatCurrency(result.eyewearCostHigh)}</div>
                    <div className="stat-label">Eyewear Cost</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</div>
                    <div className="stat-label">Insurance Covers</div>
                </div>
            </div>
        </div>
    );
}
