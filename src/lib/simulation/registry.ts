
import type { ComponentType } from "react";

import type { SimulationScene } from "./types";

import {
    browserRequestScene,
} from "@/simulations/networking/browser-request/scene";

import BrowserRequestScene from "@/simulations/networking/browser-request/BrowserRequestScene";

export interface SimulationRegistration {
    id: string;
    scene: SimulationScene;
    Component: ComponentType;
}

const registry = {
    "browser-request": {
        id: "browser-request",
        scene: browserRequestScene,
        Component: BrowserRequestScene,
    },
} satisfies Record<string, SimulationRegistration>;

export function getSimulationById(
    id: string,
): SimulationRegistration | undefined {
    return registry[id as keyof typeof registry];
}

export function getAllSimulations(): SimulationRegistration[] {
    return Object.values(registry);
}

export function hasSimulation(id: string): boolean {
    return Object.prototype.hasOwnProperty.call(registry, id);
}
