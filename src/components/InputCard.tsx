import { VisionCostInput } from '../logic/visionCostCalculations';

interface InputCardProps {
    inputs: VisionCostInput;
    onInputChange: (newInputs: Partial<VisionCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    const handleAddOnChange = (addOn: keyof VisionCostInput['addOns'], checked: boolean) => {
        onInputChange({
            addOns: {
                ...inputs.addOns,
                [addOn]: checked
            }
        });
    };

    const showGlassesOptions = inputs.serviceType === 'examGlasses' || inputs.serviceType === 'glassesOnly';
    const showContactsOptions = inputs.serviceType === 'examContacts' || inputs.serviceType === 'contactsOnly';

    return (
        <div className="card">
            <div className="input-group">
                <label htmlFor="serviceType">Vision Service Type</label>
                <select
                    id="serviceType"
                    value={inputs.serviceType}
                    onChange={(e) => onInputChange({ serviceType: e.target.value as VisionCostInput['serviceType'] })}
                >
                    <option value="examOnly">Eye Exam Only</option>
                    <option value="examGlasses">Exam + Glasses</option>
                    <option value="examContacts">Exam + Contacts</option>
                    <option value="glassesOnly">Glasses Only</option>
                    <option value="contactsOnly">Contacts Only</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="insurance">Vision Insurance</label>
                <select
                    id="insurance"
                    value={inputs.insurance}
                    onChange={(e) => onInputChange({ insurance: e.target.value as VisionCostInput['insurance'] })}
                >
                    <option value="none">No Insurance (self-pay)</option>
                    <option value="basic">Basic Vision Plan</option>
                    <option value="employer">Employer-Sponsored Plan</option>
                </select>
            </div>

            {showGlassesOptions && (
                <>
                    <div className="input-group">
                        <label htmlFor="frameType">Frame Type</label>
                        <select
                            id="frameType"
                            value={inputs.frameType}
                            onChange={(e) => onInputChange({ frameType: e.target.value as VisionCostInput['frameType'] })}
                        >
                            <option value="budget">Budget ($50-100)</option>
                            <option value="midrange">Mid-Range ($100-200)</option>
                            <option value="premium">Premium / Designer ($200-400+)</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label htmlFor="lensType">Lens Type</label>
                        <select
                            id="lensType"
                            value={inputs.lensType}
                            onChange={(e) => onInputChange({ lensType: e.target.value as VisionCostInput['lensType'] })}
                        >
                            <option value="single">Single Vision</option>
                            <option value="bifocal">Bifocal</option>
                            <option value="progressive">Progressive (No-Line Bifocal)</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Lens Add-Ons</label>
                        <div className="checkbox-group">
                            <div className="checkbox-item">
                                <input
                                    type="checkbox"
                                    id="antiGlare"
                                    checked={inputs.addOns.antiGlare}
                                    onChange={(e) => handleAddOnChange('antiGlare', e.target.checked)}
                                />
                                <label htmlFor="antiGlare">Anti-Glare Coating</label>
                            </div>
                            <div className="checkbox-item">
                                <input
                                    type="checkbox"
                                    id="blueLight"
                                    checked={inputs.addOns.blueLight}
                                    onChange={(e) => handleAddOnChange('blueLight', e.target.checked)}
                                />
                                <label htmlFor="blueLight">Blue Light Filter</label>
                            </div>
                            <div className="checkbox-item">
                                <input
                                    type="checkbox"
                                    id="transitions"
                                    checked={inputs.addOns.transitions}
                                    onChange={(e) => handleAddOnChange('transitions', e.target.checked)}
                                />
                                <label htmlFor="transitions">Transition Lenses</label>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {showContactsOptions && (
                <div className="input-group">
                    <label htmlFor="contactType">Contact Lens Type</label>
                    <select
                        id="contactType"
                        value={inputs.contactType}
                        onChange={(e) => onInputChange({ contactType: e.target.value as VisionCostInput['contactType'] })}
                    >
                        <option value="daily">Daily Disposable</option>
                        <option value="biweekly">Bi-Weekly / Monthly</option>
                        <option value="specialty">Specialty (Toric, Multifocal)</option>
                    </select>
                </div>
            )}

            <div className="input-group">
                <label htmlFor="region">Region Cost Tier</label>
                <select
                    id="region"
                    value={inputs.region}
                    onChange={(e) => onInputChange({ region: e.target.value as VisionCostInput['region'] })}
                >
                    <option value="low">Low-cost area (rural, lower cost of living)</option>
                    <option value="average">Average (suburban, typical metro)</option>
                    <option value="high">High-cost metro (NYC, SF, LA, Boston)</option>
                </select>
            </div>
        </div>
    );
}
