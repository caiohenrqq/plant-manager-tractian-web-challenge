"use client";

import {
    Combobox,
    ComboboxButton,
    ComboboxInput,
    ComboboxOption,
    ComboboxOptions,
} from "@headlessui/react";
import { useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { ChevronDown } from "@/components/icons/ChevronDownIcon/chevron-down-icon";

export type Option = { label: string; value: string };

type SearchableSelectProps = {
    placeholder: string;
    nameLabel: string;
    nameValue: string;
    options: Option[];
    value: string;
    onChange: (nextValue: string) => void;
};

export const SearchableSelect = ({
    placeholder,
    nameLabel,
    nameValue,
    options,
    value,
    onChange,
}: SearchableSelectProps) => {
    const selected = useMemo(
        () => options.find((opt) => opt.value === value) ?? null,
        [options, value],
    );

    const [query, setQuery] = useState("");

    const filteredOptions = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        if (!normalized) return options;

        return options.filter((opt) =>
            opt.label.toLowerCase().includes(normalized),
        );
    }, [options, query]);

    return (
        <div className="flex w-full">
            <input
                type="hidden"
                readOnly
                name={nameLabel}
                value={selected?.label ?? ""}
            />
            <input
                type="hidden"
                readOnly
                name={nameValue}
                value={selected?.value ?? ""}
            />

            <div className="w-full">
                <Combobox
                    value={selected}
                    onChange={(next) => {
                        onChange(next?.value ?? "");
                    }}
                >
                    <div className="relative w-full">
                        <ComboboxButton className="group relative w-full">
                            <ComboboxInput
                                placeholder={placeholder}
                                displayValue={(opt: Option | null) =>
                                    opt?.label ?? ""
                                }
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                className={twMerge(
                                    "form-input",
                                    "pr-8! text-body-sm! lg:text-body-md!",
                                    selected
                                        ? "text-slate-700"
                                        : "text-slate-500",
                                )}
                            />
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-400 transition-transform group-data-[open]:rotate-180" />
                        </ComboboxButton>

                        <ComboboxOptions
                            anchor={{ to: "bottom", gap: "4px" }}
                            className={twMerge(
                                "z-50 w-[var(--input-width)] rounded-sm bg-white p-1 shadow-xl empty:invisible",
                                "transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
                                "!max-h-[272px] overflow-y-auto outline-0",
                            )}
                        >
                            <ComboboxOption
                                disabled
                                value={null}
                                className="text-body-sm cursor-default select-none px-3 py-2.5 text-slate-400"
                            >
                                {placeholder}
                            </ComboboxOption>

                            {filteredOptions.length === 0 ? (
                                <div className="text-body-md text-slate-500 px-3 py-2">
                                    No results
                                </div>
                            ) : (
                                filteredOptions.map((opt) => (
                                    <ComboboxOption
                                        key={opt.value}
                                        value={opt}
                                        className="cursor-pointer group flex cursor-default items-center gap-2 rounded-sm px-3 py-2.5 select-none data-[focus]:bg-blue-50/50"
                                    >
                                        <div className="text-body-md text-slate-500">
                                            {opt.label}
                                        </div>
                                    </ComboboxOption>
                                ))
                            )}
                        </ComboboxOptions>
                    </div>
                </Combobox>
            </div>
        </div>
    );
};
