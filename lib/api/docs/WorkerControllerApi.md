# WorkerControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createWorker**](#createworker) | **POST** /api/workers | |
|[**deleteWorker**](#deleteworker) | **DELETE** /api/workers/{id} | |
|[**getAllWorkers**](#getallworkers) | **GET** /api/workers | |
|[**getWorkerById**](#getworkerbyid) | **GET** /api/workers/{id} | |
|[**updateWorker**](#updateworker) | **PUT** /api/workers/{id} | |

# **createWorker**
> Worker createWorker(worker)


### Example

```typescript
import {
    WorkerControllerApi,
    Configuration,
    Worker
} from './api';

const configuration = new Configuration();
const apiInstance = new WorkerControllerApi(configuration);

let worker: Worker; //

const { status, data } = await apiInstance.createWorker(
    worker
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **worker** | **Worker**|  | |


### Return type

**Worker**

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

# **deleteWorker**
> deleteWorker()


### Example

```typescript
import {
    WorkerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new WorkerControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteWorker(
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

# **getAllWorkers**
> Array<Worker> getAllWorkers()


### Example

```typescript
import {
    WorkerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new WorkerControllerApi(configuration);

const { status, data } = await apiInstance.getAllWorkers();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Worker>**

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

# **getWorkerById**
> Worker getWorkerById()


### Example

```typescript
import {
    WorkerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new WorkerControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getWorkerById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Worker**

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

# **updateWorker**
> Worker updateWorker(worker)


### Example

```typescript
import {
    WorkerControllerApi,
    Configuration,
    Worker
} from './api';

const configuration = new Configuration();
const apiInstance = new WorkerControllerApi(configuration);

let id: number; // (default to undefined)
let worker: Worker; //

const { status, data } = await apiInstance.updateWorker(
    id,
    worker
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **worker** | **Worker**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Worker**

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

