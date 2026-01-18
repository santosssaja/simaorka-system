"use server"

import { dataProvider } from "@/data/provider"

export async function signInAction() {
    await dataProvider.auth.loginGoogle()
}

export async function signOutAction() {
    await dataProvider.auth.logout()
}

export async function signUpAction() {
    await dataProvider.auth.loginGoogle()
}
