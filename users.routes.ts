// Domaine : Users
import { defineRoute } from './route-helper';

export const userProfile = defineRoute<{ id: string }>((params) => `/users/${params.id}`);
export const userSettings = defineRoute(() => '/users/settings');
export const unusedUser = defineRoute(() => '/users/unused');
