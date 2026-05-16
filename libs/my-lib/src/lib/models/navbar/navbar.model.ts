import { TemplateRef, Signal } from '@angular/core';

export interface NavItem {
  label: string;
  path: string;
  exact?: boolean;
  labelTemplate?: TemplateRef<void>;
  isActive?: Signal<boolean>;
}

export interface NavbarUser {
  name: string;
  subtitle?: string;
  avatarUrl?: string;
}
