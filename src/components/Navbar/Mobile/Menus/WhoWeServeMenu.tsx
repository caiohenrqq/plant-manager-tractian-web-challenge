import { AutomotivePartsIcon } from "@/components/icons/AutomotivePartsIcon/automotive-parts-icon";
import { ChemicalsIcon } from "@/components/icons/ChemicalsIcon/chemicals-icon";
import { FacilitiesIcon } from "@/components/icons/FacilitiesIcon/facilities-icon";
import { FleetIcon } from "@/components/icons/FleetIcon/fleet-icon";
import { FoodBeverageIcon } from "@/components/icons/FoodBeverageIcon/food-beverage-icon";
import { HeavyEquipmentIcon } from "@/components/icons/HeavyEquipmentIcon/heavy-equipment-icon";
import { ManufacturingIcon } from "@/components/icons/ManufacturingIcon/manufacturing-icon";
import { MillsAgricultureIcon } from "@/components/icons/MillsAgricultureIcon/mills-agriculture-icon";
import { MiningMetalsIcon } from "@/components/icons/MiningMetalsIcon/mining-metals-icon";
import { OilGasIcon } from "@/components/icons/OilGasIcon/oil-gas-icon";
import { PersonIcon } from "@/components/icons/PersonIcon/person-icon";
import { ChemicalsPtIcon } from "@/components/icons/ChemicalsPtIcon/chemicals-pt-icon";
import { FoodBeveragePtIcon } from "@/components/icons/FoodBeveragePtIcon/food-beverage-pt-icon";
import { MiningPtIcon } from "@/components/icons/MiningPtIcon/mining-pt-icon";
import { PulpPaperIcon } from "@/components/icons/PulpPaperIcon/pulp-paper-icon";
import { UsinasAgricolaIcon } from "@/components/icons/UsinasAgricolaIcon/usinas-agricola-icon";
import { MobileDropdownContainer } from "../MobileDropdownContainer";
import { MobileMenuLink } from "../MobileMenuLink";
import { MobileMenuSection } from "../MobileMenuSection";

interface WhoWeServeMenuProps {
    currentLanguage: string;
    dictionary: any;
    onClose: () => void;
}

export const WhoWeServeMenu = ({
    currentLanguage,
    dictionary,
    onClose,
}: WhoWeServeMenuProps) => {
    const buildHref = (href: string) => `/${currentLanguage}${href}`;

    const roleItems = [
        {
            title: dictionary.who_we_serve.items.plant_manager,
            href: buildHref("/who-we-serve/plant-manager"),
            Icon: PersonIcon,
        },
        {
            title: dictionary.who_we_serve.items.reliability_engineer,
            href: buildHref("/who-we-serve/reliability-engineer"),
            Icon: PersonIcon,
        },
        {
            title: dictionary.who_we_serve.items.maintenance_engineer,
            href: buildHref("/who-we-serve/maintenance-engineer"),
            Icon: PersonIcon,
        },
        {
            title: dictionary.who_we_serve.items.manufacturing_engineer,
            href: buildHref("/who-we-serve/manufacturing-engineer"),
            Icon: PersonIcon,
        },
    ].filter((item) => Boolean(item.title));

    const sectorItems = (
        currentLanguage === "pt"
            ? [
                  {
                      title: dictionary.who_we_serve.items.automotive_parts,
                      href: buildHref("/industry/automotive"),
                      Icon: AutomotivePartsIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.mining_metals,
                      href: buildHref("/industry/mining-sector"),
                      Icon: MiningPtIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.chemicals,
                      href: buildHref("/industry/chemical"),
                      Icon: ChemicalsPtIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.mills_agriculture,
                      href: buildHref("/industry/mills-and-agriculture"),
                      Icon: UsinasAgricolaIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.food_beverage,
                      href: buildHref("/industry/food-and-beverage"),
                      Icon: FoodBeveragePtIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.pulp_paper,
                      href: buildHref("/industry/pulp-and-paper"),
                      Icon: PulpPaperIcon,
                  },
              ]
            : [
                  {
                      title: dictionary.who_we_serve.items.automotive_parts,
                      href: buildHref("/industry/automotive"),
                      Icon: AutomotivePartsIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.chemicals,
                      href: buildHref("/industry/chemical"),
                      Icon: ChemicalsIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.facilities,
                      href: buildHref(
                          "/industry/facilities-maintenance-software",
                      ),
                      Icon: FacilitiesIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.fleet,
                      href: buildHref("/industry/fleet-maintenance-software"),
                      Icon: FleetIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.food_beverage,
                      href: buildHref("/industry/food-and-beverage"),
                      Icon: FoodBeverageIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.heavy_equipment,
                      href: buildHref(
                          "/industry/heavy-equipment-maintenance-software",
                      ),
                      Icon: HeavyEquipmentIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.manufacturing,
                      href: buildHref(
                          "/industry/manufacturing-maintenance-software",
                      ),
                      Icon: ManufacturingIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.mills_agriculture,
                      href: buildHref("/industry/mills-and-agriculture"),
                      Icon: MillsAgricultureIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.mining_metals,
                      href: buildHref("/industry/mining-sector"),
                      Icon: MiningMetalsIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.oil_gas,
                      href: buildHref("/industry/oil-gas-maintenance-software"),
                      Icon: OilGasIcon,
                  },
                  {
                      title: dictionary.who_we_serve.items.pulp_paper,
                      href: buildHref("/industry/pulp-and-paper"),
                      Icon: MillsAgricultureIcon,
                  },
              ]
    ).filter((item) => Boolean(item.title));

    const sections = [
        {
            title: dictionary.who_we_serve.by_role,
            items: roleItems,
        },
        {
            title: dictionary.who_we_serve.by_sector,
            items: sectorItems,
        },
    ];

    return (
        <MobileDropdownContainer>
            {sections.map((section) => (
                <MobileMenuSection key={section.title} title={section.title}>
                    {section.items.map((item) => (
                        <MobileMenuLink
                            key={item.title}
                            href={item.href}
                            title={item.title}
                            Icon={item.Icon}
                            onClick={onClose}
                        />
                    ))}
                </MobileMenuSection>
            ))}
        </MobileDropdownContainer>
    );
};
