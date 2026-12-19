import { describe, it, expect } from "vitest";
import {
  makeDeriver,
  verifyMessage,
  isExtendedKey,
  isValidBtcAddress,
} from "./bitcoin";
import { isValidTxid } from "./core";

/* Chiavi estese derivate dal seed canonico BIP39
   "abandon abandon … about" (m/{44,49,84}'/0'/0').
   Gli indirizzi attesi sono vettori pubblici verificati. */
const XPUB =
  "xpub6BosfCnifzxcFwrSzQiqu2DBVTshkCXacvNsWGYJVVhhawA7d4R5WSWGFNbi8Aw6ZRc1brxMyWMzG3DSSSSoekkudhUd9yLb6qx39T9nMdj";
const YPUB =
  "ypub6Ww3ibxVfGzLrAH1PNcjyAWenMTbbAosGNB6VvmSEgytSER9azLDWCxoJwW7Ke7icmizBMXrzBx9979FfaHxHcrArf3zbeJJJUZPf663zsP";
const ZPUB =
  "zpub6rFR7y4Q2AijBEqTUquhVz398htDFrtymD9xYYfG1m4wAcvPhXNfE3EfH1r1ADqtfSdVCToUG868RvUUkgDKf31mGDtKsAYz2oz2AGutZYs";

describe("derivazione indirizzi da chiavi estese", () => {
  it("xpub (BIP44, Legacy) → indirizzo di ricezione 0/0", () => {
    const d = makeDeriver(XPUB);
    expect(d.kind).toBe("p2pkh");
    expect(d.derive(0, 0)).toBe("1LqBGSKuX5yYUonjxT5qGfpUsXKYYWeabA");
  });

  it("ypub (BIP49, SegWit annidato) → indirizzo 0/0", () => {
    const d = makeDeriver(YPUB);
    expect(d.kind).toBe("p2sh");
    expect(d.derive(0, 0)).toBe("37VucYSaXLCAsxYyAPfbSi9eh4iEcbShgf");
  });

  it("zpub (BIP84, Native SegWit) → vettori ufficiali", () => {
    const d = makeDeriver(ZPUB);
    expect(d.kind).toBe("p2wpkh");
    // Vettori dallo standard BIP84
    expect(d.derive(0, 0)).toBe("bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu");
    expect(d.derive(0, 1)).toBe("bc1qnjg0jd8228aq7egyzacy8cys3knf9xvrerkf9g");
    expect(d.derive(1, 0)).toBe("bc1q8c6fshw2dlwun7ekn9qwf37cu2rn755upcp6el");
  });

  it("deriva indirizzi distinti per indici crescenti", () => {
    const d = makeDeriver(ZPUB);
    const a = d.derive(0, 0);
    const b = d.derive(0, 1);
    expect(a).not.toBe(b);
  });

  it("rifiuta una chiave estesa malformata", () => {
    expect(() => makeDeriver("zpubNONVALIDA")).toThrow();
  });
});

describe("verifica firma di messaggio (BIP-137)", () => {
  const ADDR = "1F3sAm6ZtwLAUnj7d38pGFxtP3RVEvtsbV";
  const MSG = "Possiedo questo indirizzo e dimostro di controllarlo.";
  const SIG =
    "H4A2WPgQtiaKseCXfQDRUkrhqJEUq0sNM++Yehyaafa+W9o18mfeKjnu/zb8nnpQAp2xayoiltUd8M+xuKgn5AI=";

  it("accetta una firma valida e identifica il tipo", () => {
    const r = verifyMessage(ADDR, MSG, SIG);
    expect(r.valid).toBe(true);
    expect(r.matchedType).toBe("p2pkh");
  });

  it("rifiuta se il messaggio è alterato", () => {
    const r = verifyMessage(ADDR, MSG + " ", SIG);
    expect(r.valid).toBe(false);
  });

  it("rifiuta se l'indirizzo non corrisponde", () => {
    const r = verifyMessage("1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2", MSG, SIG);
    expect(r.valid).toBe(false);
  });

  it("segnala una firma non in base64 valido", () => {
    const r = verifyMessage(ADDR, MSG, "non-una-firma!!!");
    expect(r.valid).toBe(false);
    expect(r.error).toBeTruthy();
  });

  it("segnala una firma di lunghezza errata", () => {
    const r = verifyMessage(ADDR, MSG, "AAAA");
    expect(r.valid).toBe(false);
    expect(r.error).toMatch(/65 byte/);
  });

  it("richiede un indirizzo", () => {
    const r = verifyMessage("", MSG, SIG);
    expect(r.valid).toBe(false);
  });
});

describe("validatori di input", () => {
  it("riconosce le chiavi estese", () => {
    expect(isExtendedKey(XPUB)).toBe(true);
    expect(isExtendedKey(ZPUB)).toBe(true);
    expect(isExtendedKey("1LqBGSKuX5yYUonjxT5qGfpUsXKYYWeabA")).toBe(false);
  });

  it("riconosce gli indirizzi validi (legacy, p2sh, bech32)", () => {
    expect(isValidBtcAddress("1LqBGSKuX5yYUonjxT5qGfpUsXKYYWeabA")).toBe(true);
    expect(isValidBtcAddress("37VucYSaXLCAsxYyAPfbSi9eh4iEcbShgf")).toBe(true);
    expect(isValidBtcAddress("bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu")).toBe(true);
    expect(isValidBtcAddress("non-un-indirizzo")).toBe(false);
    expect(isValidBtcAddress("")).toBe(false);
  });

  it("riconosce i txid (64 hex)", () => {
    expect(
      isValidTxid("a1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d")
    ).toBe(true);
    expect(isValidTxid("abc")).toBe(false);
    expect(isValidTxid("z".repeat(64))).toBe(false);
  });
});
