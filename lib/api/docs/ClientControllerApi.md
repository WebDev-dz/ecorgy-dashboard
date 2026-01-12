# ClientControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createClient**](#createclient) | **POST** /api/clients | |
|[**deleteClient**](#deleteclient) | **DELETE** /api/clients/{id} | |
|[**getAllClients**](#getallclients) | **GET** /api/clients | |
|[**getClientById**](#getclientbyid) | **GET** /api/clients/{id} | |
|[**updateClient**](#updateclient) | **PUT** /api/clients/{id} | |

# **createClient**
> Client createClient(client)


### Example

```typescript
import {
    ClientControllerApi,
    Configuration,
    Client
} from './api';

const configuration = new Configuration();
const apiInstance = new ClientControllerApi(configuration);

let client: Client; //

const { status, data } = await apiInstance.createClient(
    client
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **client** | **Client**|  | |


### Return type

**Client**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteClient**
> deleteClient()


### Example

```typescript
import {
    ClientControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ClientControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteClient(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAllClients**
> Array<Client> getAllClients()


### Example

```typescript
import {
    ClientControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ClientControllerApi(configuration);

const { status, data } = await apiInstance.getAllClients();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Client>**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getClientById**
> Client getClientById()


### Example

```typescript
import {
    ClientControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ClientControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getClientById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Client**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateClient**
> Client updateClient(client)


### Example

```typescript
import {
    ClientControllerApi,
    Configuration,
    Client
} from './api';

const configuration = new Configuration();
const apiInstance = new ClientControllerApi(configuration);

let id: number; // (default to undefined)
let client: Client; //

const { status, data } = await apiInstance.updateClient(
    id,
    client
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **client** | **Client**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Client**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

