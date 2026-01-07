"use server"

import { Backend } from "@/backend"
import { redirect } from "next/navigation"

export async function signInAction() {
    await Backend.auth.signIn()
}

export async function signOutAction() {
    await Backend.auth.signOut()
}

export async function signUpAction() {
    await Backend.auth.signIn()
}
