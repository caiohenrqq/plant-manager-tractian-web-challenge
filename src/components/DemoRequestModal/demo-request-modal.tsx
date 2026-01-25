"use client";

import { Dialog, DialogPanel } from "@headlessui/react";
import { type FormEvent, useEffect, useState } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

import { CloseIcon } from "@/components/icons/CloseIcon/close-icon";
import { InputField } from "../InputField/input-field";
import { SearchableSelect } from "../SearchableSelect/searchable-select";

type Option = { label: string; value: string };

export type DemoRequestModalDictionary = {
    title: string;
    subtitle: string;
    placeholders: {
        name: string;
        email: string;
        job_title: string;
        industry_sector: string;
        solution_of_interest: string;
    };
    submit_button: string;
    job_titles: Option[];
    industry_sectors: Option[];
    solutions: Option[];
};

type DemoRequestModalProps = {
    isOpen: boolean;
    onClose: () => void;
    dictionary: DemoRequestModalDictionary;
};

export const DemoRequestModal = ({
    isOpen,
    onClose,
    dictionary,
}: DemoRequestModalProps) => {
    useEffect(() => {
        if (!isOpen) return;
        import("@/styles/react-international-phone.css");
    }, [isOpen]);

    const {
        job_titles: jobTitles,
        industry_sectors: industrySectors,
        solutions,
        placeholders,
        submit_button: submitButton,
        subtitle,
        title,
    } = dictionary;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("+1 ");
    const [jobTitleValue, setJobTitleValue] = useState<string>("");
    const [industrySectorValue, setIndustrySectorValue] = useState<string>("");
    const [solutionValue, setSolutionValue] = useState<string>("");

    const isFormComplete =
        name.trim().length > 0 &&
        email.trim().length > 0 &&
        phone.trim().length > 0 &&
        jobTitleValue.trim().length > 0 &&
        industrySectorValue.trim().length > 0 &&
        solutionValue.trim().length > 0;

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        if (!isFormComplete) return;

        const payload = {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            jobTitle: jobTitleValue.trim(),
            industrySector: industrySectorValue.trim(),
            solutionOfInterest: solutionValue.trim(),
        };

        console.log("Expected back-end format:", payload);

        onClose();
    };

    return (
        <Dialog open={isOpen} onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-slate-900/70" aria-hidden="true" />

            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <DialogPanel className="duration-default relative w-full shadow-xl transition-all md:w-auto">
                        <div className="absolute right-3 top-3 z-20 size-6">
                            <button
                                type="button"
                                aria-label="close-modal"
                                onClick={onClose}
                                className="duration-default rounded-sm text-slate-500 hover:text-blue-600"
                            >
                                <CloseIcon className="size-3 w-full" />
                            </button>
                        </div>

                        <div className="flex max-w-3xl flex-col rounded-sm bg-white text-left">
                            <div className="w-full bg-slate-50 px-6 py-8 md:px-16 lg:py-12">
                                <article className="mb-6 flex flex-col gap-y-2 px-5 text-center">
                                    <h2 className="font-semibold text-title-xs lg:text-title-md text-slate-700">
                                        {title}
                                    </h2>
                                    <h3 className="text-slate-500 text-body-md">
                                        {subtitle}
                                    </h3>
                                </article>

                                <form
                                    id="modalDemoForm"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="pointer-events-none absolute -top-[9999px] opacity-0">
                                        <input
                                            autoComplete="off"
                                            id="website"
                                            tabIndex={-1}
                                            type="text"
                                            name="website"
                                        />
                                    </div>

                                    <div className="flex w-full flex-col gap-y-3">
                                        <InputField
                                            id="name-modal-form"
                                            name="name"
                                            placeholder={placeholders.name}
                                            value={name}
                                            onChange={setName}
                                        />

                                        <InputField
                                            id="email-modal-form"
                                            name="email"
                                            placeholder={placeholders.email}
                                            value={email}
                                            onChange={setEmail}
                                        />

                                        <section className="flex w-full flex-col gap-3 sm:flex-row">
                                            <fieldset
                                                className="default-fieldset flex w-full flex-col gap-2 primary"
                                                data-cid="phone-number"
                                            >
                                                <div className="relative">
                                                    <PhoneInput
                                                        defaultCountry="us"
                                                        value={phone}
                                                        onChange={(value) =>
                                                            setPhone(value)
                                                        }
                                                        inputProps={{
                                                            id: "phone-modal-form",
                                                            name: "phone",
                                                        }}
                                                        className="w-full"
                                                    />
                                                </div>
                                            </fieldset>

                                            <div className="relative mx-auto flex w-full flex-col gap-2">
                                                <SearchableSelect
                                                    placeholder={
                                                        placeholders.job_title
                                                    }
                                                    nameLabel="jobTitle[label]"
                                                    nameValue="jobTitle[value]"
                                                    options={jobTitles}
                                                    value={jobTitleValue}
                                                    onChange={setJobTitleValue}
                                                />
                                            </div>
                                        </section>

                                        <div className="relative mx-auto flex w-full flex-col gap-2">
                                            <SearchableSelect
                                                placeholder={
                                                    placeholders.industry_sector
                                                }
                                                nameLabel="industrySector[label]"
                                                nameValue="industrySector[value]"
                                                options={industrySectors}
                                                value={industrySectorValue}
                                                onChange={
                                                    setIndustrySectorValue
                                                }
                                            />
                                        </div>

                                        <div className="relative mx-auto flex w-full flex-col gap-2">
                                            <SearchableSelect
                                                placeholder={
                                                    placeholders.solution_of_interest
                                                }
                                                nameLabel="solutionOfInterest[label]"
                                                nameValue="solutionOfInterest[value]"
                                                options={solutions}
                                                value={solutionValue}
                                                onChange={setSolutionValue}
                                            />
                                        </div>

                                        <button
                                            className="duration-150 min-w-full max-w-fit rounded-sm bg-green-600 px-6 py-3 text-center font-medium text-body-lg leading-[22px] text-white transition ease-in-out hover:bg-green-900 active:bg-green-950 disabled:cursor-not-allowed disabled:bg-slate-300 lg:leading-6"
                                            type="submit"
                                            disabled={!isFormComplete}
                                        >
                                            {submitButton}
                                        </button>

                                        <div className="cloudflare-turnstile h-0" />
                                    </div>
                                </form>
                            </div>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};
