/* Kept common HTTP methods for API testing */

import { expect } from '@playwright/test';
import bookingData from '../../test-data/booking.json' with { type: 'json' };
import { apps } from '../../config/apps.js';


export class Restful_Booker {

        static async get(request, url, options = {}) {
            return await request.get(url, options);
        }

        static async post(request, url, payload, options = {}) {
            return await request.post(url, { data: payload, ...options });
        }

        static async put(request, url, payload, options = {}) {
            return await request.put(url, { data: payload, ...options });
        }

        static async patch(request, url, payload, options = {}) {
            return await request.patch(url, { data: payload, ...options });
        }

        static async delete(request, url, options = {}) {
            return await request.delete(url, options);
        }


    static async getToken(request) {
        const response = await request.post(`${apps['restful-booker'].baseURL}/auth`,
            {
                data: {
                    username: bookingData[3].username,
                    password: bookingData[3].password
                }
            }
        );

        const responseBody = await response.json();
        expect(responseBody.token).toBeTruthy();
        return responseBody.token;
    }

    /* ValidateSchema */
    static async validateSchema(schema, response) {

        const responseBody = await response.json();

        expect(() => schema.parse(responseBody)).not.toThrow();
        
        return responseBody;
    }


}