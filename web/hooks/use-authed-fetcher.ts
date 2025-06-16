"use client"

import * as React from "react"
import { useAuth } from "@/components/auth/auth-provider"

/**
 * React hook that returns an SWR-compatible fetcher function.
 *
 * Le fetcher inclut automatiquement le token d'authentification
 * (s'il est disponible) et gère les erreurs HTTP standard :
 *   • 401 → déclenche `logout()` pour déconnecter l'utilisateur.
 *   • autres codes ≠ 2xx → lève une Error avec le body (si dispo).
 */
export function useAuthedFetcher() {
  const { token, logout } = useAuth()

  return React.useCallback(
    async <TData,>(url: string): Promise<TData> => {
      const res = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })

      if (res.status === 401) {
        // Token invalid / expired ⇒ déconnexion.
        logout()
        throw new Error("Unauthorized")
      }

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || res.statusText)
      }

      // Suppose que l'API renvoie du JSON
      return (await res.json()) as TData
    },
    [token, logout],
  )
} 