# DoctorsApi

All URIs are relative to *http://localhost:8080/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createDoctor**](DoctorsApi.md#createdoctor) | **POST** /doctors | Create a doctor |
| [**deleteDoctor**](DoctorsApi.md#deletedoctor) | **DELETE** /doctors/{id} | Delete a doctor |
| [**getDoctor**](DoctorsApi.md#getdoctor) | **GET** /doctors/{id} | Get a doctor |
| [**listDoctors**](DoctorsApi.md#listdoctors) | **GET** /doctors | List doctors |
| [**updateDoctor**](DoctorsApi.md#updatedoctor) | **PUT** /doctors/{id} | Update a doctor |



## createDoctor

> Doctor createDoctor(doctorInput)

Create a doctor

Creates a new doctor. A doctor with the same email already exists.

### Example

```ts
import {
  Configuration,
  DoctorsApi,
} from 'medical-system-sdk';
import type { CreateDoctorRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DoctorsApi(config);

  const body = {
    // DoctorInput
    doctorInput: {"fullName":"Alex Morgan","specialization":"Cardiology","email":"alex.morgan@example.com","phone":"+380000000001"},
  } satisfies CreateDoctorRequest;

  try {
    const data = await api.createDoctor(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **doctorInput** | [DoctorInput](DoctorInput.md) |  | |

### Return type

[**Doctor**](Doctor.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Doctor created. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **409** | A doctor with the same email already exists. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteDoctor

> deleteDoctor(id)

Delete a doctor

Deletes an existing doctor by ID. Doctors with related appointments cannot be deleted.

### Example

```ts
import {
  Configuration,
  DoctorsApi,
} from 'medical-system-sdk';
import type { DeleteDoctorRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DoctorsApi(config);

  const body = {
    // number | Unique resource ID.
    id: 1,
  } satisfies DeleteDoctorRequest;

  try {
    const data = await api.deleteDoctor(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `number` | Unique resource ID. | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Doctor deleted. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | The requested resource does not exist. |  -  |
| **409** | The doctor cannot be deleted while appointments reference this doctor. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getDoctor

> Doctor getDoctor(id)

Get a doctor

Returns one doctor by ID.

### Example

```ts
import {
  Configuration,
  DoctorsApi,
} from 'medical-system-sdk';
import type { GetDoctorRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DoctorsApi(config);

  const body = {
    // number | Unique resource ID.
    id: 1,
  } satisfies GetDoctorRequest;

  try {
    const data = await api.getDoctor(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `number` | Unique resource ID. | [Defaults to `undefined`] |

### Return type

[**Doctor**](Doctor.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Doctor details. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | The requested resource does not exist. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listDoctors

> Array&lt;Doctor&gt; listDoctors(specialization)

List doctors

Returns all matching doctors. An empty result is returned as an empty array.

### Example

```ts
import {
  Configuration,
  DoctorsApi,
} from 'medical-system-sdk';
import type { ListDoctorsRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DoctorsApi(config);

  const body = {
    // string | Filter doctors by specialty. (optional)
    specialization: Cardiology,
  } satisfies ListDoctorsRequest;

  try {
    const data = await api.listDoctors(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **specialization** | `string` | Filter doctors by specialty. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;Doctor&gt;**](Doctor.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | List of doctors. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateDoctor

> Doctor updateDoctor(id, doctorInput)

Update a doctor

Replaces the editable fields of an existing doctor. All input fields are required. A doctor with the same email already exists.

### Example

```ts
import {
  Configuration,
  DoctorsApi,
} from 'medical-system-sdk';
import type { UpdateDoctorRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DoctorsApi(config);

  const body = {
    // number | Unique resource ID.
    id: 1,
    // DoctorInput
    doctorInput: {"fullName":"Alex Morgan","specialization":"Cardiology","email":"alex.morgan@example.com","phone":"+380000000001"},
  } satisfies UpdateDoctorRequest;

  try {
    const data = await api.updateDoctor(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `number` | Unique resource ID. | [Defaults to `undefined`] |
| **doctorInput** | [DoctorInput](DoctorInput.md) |  | |

### Return type

[**Doctor**](Doctor.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Doctor updated. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | The requested resource does not exist. |  -  |
| **409** | A doctor with the same email already exists. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

