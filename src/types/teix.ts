export interface TeixCommand {
  id: string;
  title: string;
  category?: string;
  keybinding?: string;
}

export interface TeixManifest {
  id: string;
  name: string;
  displayName?: string;
  version: string;
  publisher: string;
  description: string;
  icon?: string;
  main?: string;
  wasm?: string;
  permissions?: string[];
}

export interface MarketplaceItem {
  id: string;
  name: string;
  version: string;
  publisher: string;
  description: string;
  downloads: number;
  rating: number;
  icon_url: string;
  tags: string[];
  isInstalled?: boolean;
}
