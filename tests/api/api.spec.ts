import {test, expect} from '@playwright/test'
import { request } from 'http'

test.describe.parallel("API testing",()=>{
    const baseUrl = "https://reqres.in/api/"

    test("Simple API Test - Assert Response Status",async({request})=>{
        const response = await request.get(`${baseUrl}user/3`)
        expect(response.status()).toBe(200)
    })

    test("Testing an non existing endpoint",async({request})=>{
        const response = await request.get(`${baseUrl}/user/237819`)
        expect(response.status()).toBe(404)
    })

    test("GET request - Assert User detail",async({request})=>{
        const response = await request.get(`${baseUrl}user/3`)
        const responseBody = JSON.parse(await response.text())
        expect(responseBody.data.year).toBe(2002)
        expect(responseBody.data.name).toBeTruthy()
        expect(responseBody.data.color).toBeTruthy()
        expect(responseBody.data.pantone_value).toBeTruthy()
        expect(responseBody.support.url).toBeTruthy()
        expect(responseBody.support.text).toBeTruthy()
    })

    test("GET request - Assert User List",async({request})=>{
        const response = await request.get(`${baseUrl}users?page=2`)
        const responseBody = JSON.parse(await response.text())
        expect(responseBody.data).toHaveLength(6)
    })

    test("POST request - Create new user",async({request})=>{
        const response = await request.post(`${baseUrl}'/user'`,{
            data: {
                id: 1500,
            }
        })
        const responseBody = JSON.parse(await response.text())
        expect(response.status()).toBe(201)
        expect(responseBody.id).toBe(1500)
        expect(responseBody.createdAt).toBeTruthy()
    })

    test("POST request - Login Sucessfully",async({request})=>{
        const response = await request.post(`${baseUrl}'/login'`,{
            data:{
                email: 'eve.holt@reqres.in',
                password: 'cityslicka'
            }
        })
        const responseBody = JSON.parse(await response.text())
        expect(response.status()).toBe(201)
        expect(responseBody.id).toBeTruthy()

    })
    
    test("PUT request - Update User",async({request})=>{
        const newName = 'Wuandalo'
        const newJob = 'QA'
        const response = await request.put(`${baseUrl}'/users/3'`,{
            data:{
                name: newName,
                job: newJob
            }
        })

        const responseBody = JSON.parse(await response.text())
        expect(response.status()).toBe(200)
        expect(responseBody.name).toBe(newName)
        expect(responseBody.job).toBe(newJob)
        expect(responseBody.updatedAt).toContain('2024')
    })

    test("DELETE request - Delete User",async({request})=>{
        const response = await request.delete(`${baseUrl}'users/3'`)
        expect(response.status()).toBe(204)

    })

})