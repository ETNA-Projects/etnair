"use client";

import React, { useState } from "react";
import ProgressBar from "@/components/ProgressBarCreateListing/ProgressBarCreateListing";
import FormStep from "@/app/listings/my-listings/components/FormStep/FormStep";
import styles from "./ListingForm.module.css";
import ButtonContainer from "@/app/listings/my-listings/components/ButtonContainerCreateListing/ButtonContainerListingForm";
import { IListing } from "@/interfaces/listing.interface";
import AvailabilityManager from "@/app/listings/my-listings/components/AvailabilityManager/AvailabilityManager";
import ConfirmationStepCreateListing from "@/app/listings/my-listings/components/ConfirmationStepListingForm/ConfirmationStepListingForm";
import FormField from "@/app/listings/my-listings/components/FormField/FormField";
import { Listing } from "@/models/listing.model";
import { ListingCreationRequestDto } from "@/types/listingCreationRequest.dto";
import ImageUploader from "../ImageUploader/ImageUploader";

type ListingFormParams = {
    initialData: IListing;
    onSubmit: (data: ListingCreationRequestDto) => void;
    isUpdate?: boolean;
}

const ListingForm: React.FC<ListingFormParams> = ({ initialData, onSubmit, isUpdate }) => {
    const [step, setStep] = useState(1);
    // Initialisation de formData avec l'interface IListing
    const [formData, setFormData] = useState<IListing>(initialData);

    const handleNextStep = () => setStep((prevStep) => prevStep + 1);
    const handlePreviousStep = () => setStep((prevStep) => Math.max(prevStep - 1, 1));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };


    const handleFinalSubmit = () => {
        onSubmit(ListingCreationRequestDto.fromJson(formData));
    };

    const renderFormStep = () => {
        if (step <= Listing.LISTING_STEPS_SCHEMA.length) {
            const currentStep = Listing.LISTING_STEPS_SCHEMA[step - 1];

            if (currentStep.title === "Images") {
                return (
                    <FormStep title={currentStep.title}>
                        <ImageUploader
                            images={formData.images || []}
                            onChange={(updatedImages) =>
                                setFormData((prev) => ({ ...prev, images: updatedImages }))
                            }
                        />
                    </FormStep>
                );
            }

            return (
                <FormStep title={currentStep.title}>
                    {currentStep.fields.map((field) => (
                        <FormField
                            key={field.name}
                            field={field}
                            value={formData[field.name as keyof IListing]}
                            onChange={handleChange}
                        />
                    ))}
                    {step === 5 && (
                        <AvailabilityManager
                            availabilities={formData.availabilities}
                            onChange={(updatedAvailabilities) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    availabilities: updatedAvailabilities,
                                }))
                            }
                        />
                    )}
                </FormStep>
            );
        }

        return <ConfirmationStepCreateListing data={formData} />;
    };

    return (
        <div className={styles.container}>
            <ProgressBar
                steps={[...Listing.LISTING_STEPS_SCHEMA.map((s) => s.title), "Confirmation"]}
                currentStep={step}
            />            {renderFormStep()}
            <ButtonContainer
                onPrevious={handlePreviousStep}
                onNext={step === Listing.LISTING_STEPS_SCHEMA.length + 1 ? handleFinalSubmit : handleNextStep}
                isLastStep={step === Listing.LISTING_STEPS_SCHEMA.length + 1}
                isFirstStep={step === 1}
                isUpdate={isUpdate}
            />
        </div>
    );
};

export default ListingForm;