import { HttpRequestMethod } from "../generated/api"

export function fetch(input) {
  let request = null

  if (input.cart.buyerIdentity?.email) {
    request = buildRequest(input)
  }
  return { request }
}

function buildRequest(input) {
  const SERVER_URL = "https://server_url.com/api";

  const body = {
    cart: {
      buyerIdentity: {
        email: input.cart.buyerIdentity?.email,
        isAuthenticated: input.cart.buyerIdentity?.isAuthenticated
      },
      cost: {
        totalAmount: {
          amount: input.cart.cost.totalAmount.amount,
        }
      }
    }
  }

  return {
    method: HttpRequestMethod.Post,
    url: SERVER_URL,
    headers: [
      { name: "accept", value: "application/json" }
    ],
    jsonBody: body,
    policy: {
      readTimeoutMs: 2000
    }
  };
}