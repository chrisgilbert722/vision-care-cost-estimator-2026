import { VisionCostResult, VisionCostInput } from '../logic/visionCostCalculations';

interface BreakdownTableProps {
    result: VisionCostResult;
    inputs: VisionCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const serviceLabels = {
        examOnly: 'Eye Exam Only',
        examGlasses: 'Exam + Glasses',
        examContacts: 'Exam + Contacts',
        glassesOnly: 'Glasses Only',
        contactsOnly: 'Contacts Only'
    };

    const insuranceLabels = {
        none: 'No Insurance (self-pay)',
        basic: 'Basic Vision Plan',
        employer: 'Employer-Sponsored Plan'
    };

    const frameLabels = {
        budget: 'Budget',
        midrange: 'Mid-Range',
        premium: 'Premium / Designer'
    };

    const lensLabels = {
        single: 'Single Vision',
        bifocal: 'Bifocal',
        progressive: 'Progressive'
    };

    const contactLabels = {
        daily: 'Daily Disposable',
        biweekly: 'Bi-Weekly / Monthly',
        specialty: 'Specialty (Toric, Multifocal)'
    };

    const regionLabels = {
        low: 'Low-cost area',
        average: 'Average',
        high: 'High-cost metro'
    };

    const showGlasses = inputs.serviceType === 'examGlasses' || inputs.serviceType === 'glassesOnly';
    const showContacts = inputs.serviceType === 'examContacts' || inputs.serviceType === 'contactsOnly';
    const showExam = inputs.serviceType !== 'glassesOnly' && inputs.serviceType !== 'contactsOnly';

    const addOns = [];
    if (inputs.addOns.antiGlare) addOns.push('Anti-Glare');
    if (inputs.addOns.blueLight) addOns.push('Blue Light Filter');
    if (inputs.addOns.transitions) addOns.push('Transitions');

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Service Type</td>
                        <td style={{ textAlign: 'right' }}>{serviceLabels[inputs.serviceType]}</td>
                    </tr>
                    <tr>
                        <td>Insurance</td>
                        <td style={{ textAlign: 'right' }}>{insuranceLabels[inputs.insurance]}</td>
                    </tr>
                    <tr>
                        <td>Region</td>
                        <td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td>
                    </tr>
                    {showExam && (
                        <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                            <td>Eye Exam</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.examCostLow)} – {formatCurrency(result.examCostHigh)}</td>
                        </tr>
                    )}
                    {showGlasses && (
                        <>
                            <tr style={!showExam ? { borderTop: '2px solid var(--color-border)' } : {}}>
                                <td>Frames ({frameLabels[inputs.frameType]})</td>
                                <td style={{ textAlign: 'right' }}>{formatCurrency(result.frameCostLow)} – {formatCurrency(result.frameCostHigh)}</td>
                            </tr>
                            <tr>
                                <td>Lenses ({lensLabels[inputs.lensType]})</td>
                                <td style={{ textAlign: 'right' }}>{formatCurrency(result.lensCostLow)} – {formatCurrency(result.lensCostHigh)}</td>
                            </tr>
                            {result.addOnsCostHigh > 0 && (
                                <tr>
                                    <td>Add-Ons ({addOns.join(', ')})</td>
                                    <td style={{ textAlign: 'right' }}>{formatCurrency(result.addOnsCostLow)} – {formatCurrency(result.addOnsCostHigh)}</td>
                                </tr>
                            )}
                        </>
                    )}
                    {showContacts && (
                        <tr style={!showExam ? { borderTop: '2px solid var(--color-border)' } : {}}>
                            <td>Contacts - Annual ({contactLabels[inputs.contactType]})</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.contactsCostLow)} – {formatCurrency(result.contactsCostHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Before Insurance</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.totalBeforeInsuranceLow)} – {formatCurrency(result.totalBeforeInsuranceHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)', color: 'var(--color-positive)' }}>
                        <td>Insurance Covers</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.outOfPocketHigh <= 300 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Your Out-of-Pocket Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td colSpan={2} style={{ fontWeight: 600, color: 'var(--color-text-muted)', paddingTop: 'var(--space-4)' }}>
                            Cost Comparisons (informational)
                        </td>
                    </tr>
                    <tr>
                        <td>Warehouse Club (Costco, etc.)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.warehouseClubRate)}</td>
                    </tr>
                    <tr>
                        <td>Online Retailer (Zenni, etc.)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.onlineRetailerRate)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
