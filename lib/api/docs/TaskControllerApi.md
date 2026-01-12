# TaskControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createTask**](#createtask) | **POST** /api/tasks | |
|[**deleteTask**](#deletetask) | **DELETE** /api/tasks/{id} | |
|[**getAllTasks**](#getalltasks) | **GET** /api/tasks | |
|[**getTaskById**](#gettaskbyid) | **GET** /api/tasks/{id} | |
|[**getTasksByClient**](#gettasksbyclient) | **GET** /api/tasks/client/{clientId} | |
|[**getTasksByProduct**](#gettasksbyproduct) | **GET** /api/tasks/product/{productId} | |
|[**getTasksByStatus**](#gettasksbystatus) | **GET** /api/tasks/status/{status} | |
|[**getTasksByWorker**](#gettasksbyworker) | **GET** /api/tasks/worker/{workerId} | |
|[**updateTask**](#updatetask) | **PUT** /api/tasks/{id} | |

# **createTask**
> Task createTask(task)


### Example

```typescript
import {
    TaskControllerApi,
    Configuration,
    Task
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let task: Task; //

const { status, data } = await apiInstance.createTask(
    task
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **task** | **Task**|  | |


### Return type

**Task**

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

# **deleteTask**
> deleteTask()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteTask(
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

# **getAllTasks**
> Array<Task> getAllTasks()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

const { status, data } = await apiInstance.getAllTasks();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Task>**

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

# **getTaskById**
> Task getTaskById()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getTaskById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Task**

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

# **getTasksByClient**
> Array<Task> getTasksByClient()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let clientId: number; // (default to undefined)

const { status, data } = await apiInstance.getTasksByClient(
    clientId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **clientId** | [**number**] |  | defaults to undefined|


### Return type

**Array<Task>**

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

# **getTasksByProduct**
> Array<Task> getTasksByProduct()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let productId: number; // (default to undefined)

const { status, data } = await apiInstance.getTasksByProduct(
    productId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productId** | [**number**] |  | defaults to undefined|


### Return type

**Array<Task>**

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

# **getTasksByStatus**
> Array<Task> getTasksByStatus()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let status: string; // (default to undefined)

const { status, data } = await apiInstance.getTasksByStatus(
    status
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **status** | [**string**] |  | defaults to undefined|


### Return type

**Array<Task>**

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

# **getTasksByWorker**
> Array<Task> getTasksByWorker()


### Example

```typescript
import {
    TaskControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let workerId: number; // (default to undefined)

const { status, data } = await apiInstance.getTasksByWorker(
    workerId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **workerId** | [**number**] |  | defaults to undefined|


### Return type

**Array<Task>**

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

# **updateTask**
> Task updateTask(task)


### Example

```typescript
import {
    TaskControllerApi,
    Configuration,
    Task
} from './api';

const configuration = new Configuration();
const apiInstance = new TaskControllerApi(configuration);

let id: number; // (default to undefined)
let task: Task; //

const { status, data } = await apiInstance.updateTask(
    id,
    task
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **task** | **Task**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Task**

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

