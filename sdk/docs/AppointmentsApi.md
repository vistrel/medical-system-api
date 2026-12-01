# AppointmentsApi

All URIs are relative to *http://localhost:8080/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createAppointment**](AppointmentsApi.md#createappointment) | **POST** /appointments | Create an appointment |
| [**deleteAppointment**](AppointmentsApi.md#deleteappointment) | **DELETE** /appointments/{id} | Delete an appointment |
| [**getAppointment**](AppointmentsApi.md#getappointment) | **GET** /appointments/{id} | Get an appointment |
| [**listAppointments**](AppointmentsApi.md#listappointments) | **GET** /appointments | List appointments |
| [**updateAppointment**](AppointmentsApi.md#updateappointment) | **PUT** /appointments/{id} | Update an appointment |



## createAppointment

> Appointment createAppointment(appointmentInput)

Create an appointment

Creates a new appointment. The referenced doctor must exist. A scheduled appointment cannot share a start time with another scheduled appointment for the same doctor.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from 'medical-system-sdk';
import type { CreateAppointmentRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // AppointmentInput
    appointmentInput: {"doctorId":1,"patientName":"Taylor Smith","scheduledAt":"2027-01-15T10:00:00+02:00","reason":"Routine consultation","status":"scheduled"},
  } satisfies CreateAppointmentRequest;

  try {
    const data = await api.createAppointment(body);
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
| **appointmentInput** | [AppointmentInput](AppointmentInput.md) |  | |

### Return type

[**Appointment**](Appointment.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Appointment created. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | Referenced doctor not found. |  -  |
| **409** | A scheduled appointment cannot share a start time with another scheduled appointment for the same doctor. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteAppointment

> deleteAppointment(id)

Delete an appointment

Deletes an existing appointment by ID. No response body is returned on success.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from 'medical-system-sdk';
import type { DeleteAppointmentRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // number | Unique resource ID.
    id: 1,
  } satisfies DeleteAppointmentRequest;

  try {
    const data = await api.deleteAppointment(body);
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
| **204** | Appointment deleted. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | The requested resource does not exist. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getAppointment

> Appointment getAppointment(id)

Get an appointment

Returns one appointment by ID.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from 'medical-system-sdk';
import type { GetAppointmentRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // number | Unique resource ID.
    id: 1,
  } satisfies GetAppointmentRequest;

  try {
    const data = await api.getAppointment(body);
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

[**Appointment**](Appointment.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Appointment details. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | The requested resource does not exist. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listAppointments

> Array&lt;Appointment&gt; listAppointments(doctorId, status)

List appointments

Returns all matching appointments. An empty result is returned as an empty array.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from 'medical-system-sdk';
import type { ListAppointmentsRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // number | Filter appointments by doctor ID. (optional)
    doctorId: 1,
    // 'scheduled' | 'completed' | 'cancelled' | Filter appointments by status. (optional)
    status: scheduled,
  } satisfies ListAppointmentsRequest;

  try {
    const data = await api.listAppointments(body);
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
| **doctorId** | `number` | Filter appointments by doctor ID. | [Optional] [Defaults to `undefined`] |
| **status** | `scheduled`, `completed`, `cancelled` | Filter appointments by status. | [Optional] [Defaults to `undefined`] [Enum: scheduled, completed, cancelled] |

### Return type

[**Array&lt;Appointment&gt;**](Appointment.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | List of appointments. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateAppointment

> Appointment updateAppointment(id, appointmentInput)

Update an appointment

Replaces the editable fields of an existing appointment. All input fields are required. The referenced doctor must exist. A scheduled appointment cannot share a start time with another scheduled appointment for the same doctor.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from 'medical-system-sdk';
import type { UpdateAppointmentRequest } from 'medical-system-sdk';

async function example() {
  console.log("🚀 Testing medical-system-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // number | Unique resource ID.
    id: 1,
    // AppointmentInput
    appointmentInput: {"doctorId":1,"patientName":"Taylor Smith","scheduledAt":"2027-01-15T10:00:00+02:00","reason":"Routine consultation","status":"scheduled"},
  } satisfies UpdateAppointmentRequest;

  try {
    const data = await api.updateAppointment(body);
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
| **appointmentInput** | [AppointmentInput](AppointmentInput.md) |  | |

### Return type

[**Appointment**](Appointment.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Appointment updated. |  -  |
| **400** | Invalid request parameters or body. |  -  |
| **401** | Missing or invalid bearer token. |  -  |
| **404** | Appointment or referenced doctor not found. |  -  |
| **409** | A scheduled appointment cannot share a start time with another scheduled appointment for the same doctor. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

