import {
    LinkProps as ReactLinkProps,
    Location as ReactLocation,
    NavigateOptions as ReactNavigateOptions,
    Path as ReactPath,
} from "react-router";
import { Obj } from "@qson/js";

export interface Location<State=any> extends ReactLocation<State> {
    query:Obj;
}

export interface LinkProps extends ReactLinkProps {
    query?:Obj;
}

export interface Path extends Partial<ReactPath> {
    query?:Obj;
}

export interface NavigateOptions extends ReactNavigateOptions {
    query?:Obj;
    hash?:string;
}
