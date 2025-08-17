import fs from "node:fs";
import * as jose from "jose";
import * as dfns from "date-fns";

interface _meta {
    code: number
}

interface Geo {
    latitude: number;
    longitude: number;
}

interface Location {
    name: string;
    id: string;
    adm1: string;
    adm2: string;
    country: string;
}

interface CityResponse extends _meta {
    location: Location[];
}

const getToken = async () => {
    const privateKeyPEM = fs.readFileSync("/Users/weijian/code/mcp-weather/ed25519-private.pem", "utf8");

    const privateKey = await jose.importPKCS8(privateKeyPEM, "EdDSA");

    const now = new Date();

    return new jose.SignJWT({
        sub: "4CTM84UK8Q",
        iat: Math.floor(dfns.addSeconds(now, -30).getTime() / 1000),
        exp: Math.floor(dfns.addSeconds(now, 100).getTime() / 1000),
    })
        .setProtectedHeader({
            alg: "EdDSA",
            kid: "TBB6BRM86Y"
        })
        .sign(privateKey);
}

export const getLocation = async ({latitude, longitude}: Geo) => {
    let response = await fetch(`https://pa3qqqbdyg.re.qweatherapi.com/geo/v2/city/lookup?location=${longitude},${latitude}`, {
        headers: {
            Authorization: `Bearer ${await getToken()}`,
        }
    });

    let city = await response.json() as CityResponse;
    return city.location[0];
}

interface Weather {
    text: string;
    windDir: string;
}

interface WeatherResponse extends _meta {
    now: Weather;
}

export const getWeather = async (locationId: string) => {
    let response = await fetch(`https://pa3qqqbdyg.re.qweatherapi.com/v7/weather/now?location=${locationId}`, {
        headers: {
            Authorization: `Bearer ${await getToken()}`,
        }
    });

    let weather = await response.json() as WeatherResponse;
    return weather.now
}
