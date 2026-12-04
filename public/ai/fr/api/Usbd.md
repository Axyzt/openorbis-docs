# orbis/Usbd.h

```c
#include <orbis/Usbd.h>
```

## Fonctions avec prototype (Usbd.h)

### sceUsbdInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 12)
- Édition de liens: `-lSceUsbd`
- NID: `TOhg7P6kTH4`

```c
int32_t sceUsbdInit();
```

Commentaire du header: Requires libSceUsbd.sprx to be loaded.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdExit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 13)
- Édition de liens: `-lSceUsbd`
- NID: `Fq6+0Fm55xU`

```c
int32_t sceUsbdExit();
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDeviceList

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 15)
- Édition de liens: `-lSceUsbd`
- NID: `8qB9Ar4P5nc`

```c
int32_t sceUsbdGetDeviceList(libusb_device ***list);
```

**Paramètres**

1. `list` (`libusb_device ***`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFreeDeviceList

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 16)
- Édition de liens: `-lSceUsbd`
- NID: `EQ6SCLMqzkM`

```c
int32_t sceUsbdFreeDeviceList(libusb_device **list);
```

**Paramètres**

1. `list` (`libusb_device **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdOpen

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 17)
- Édition de liens: `-lSceUsbd`
- NID: `VJ6oMq-Di2U`

```c
int32_t sceUsbdOpen(libusb_device *dev, libusb_device_handle **dev_handle);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `dev_handle` (`libusb_device_handle **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdOpenDeviceWithVidPid

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 18)
- Édition de liens: `-lSceUsbd`
- NID: `vrQXYRo1Gwk`

```c
libusb_device_handle *sceUsbdOpenDeviceWithVidPid(uint16_t vendor_id, uint16_t product_id);
```

**Paramètres**

1. `vendor_id` (`uint16_t`)
2. `product_id` (`uint16_t`)

**Retour**: `libusb_device_handle *`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdGetBusNumber

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 20)
- Édition de liens: `-lSceUsbd`
- NID: `t7WE9mb1TB8`

```c
uint8_t sceUsbdGetBusNumber(libusb_device *dev);
```

**Paramètres**

1. `dev` (`libusb_device *`)

**Retour**: `uint8_t`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdGetDeviceAddress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 21)
- Édition de liens: `-lSceUsbd`
- NID: `GjlCrU4GcIY`

```c
uint8_t sceUsbdGetDeviceAddress(libusb_device *dev);
```

**Paramètres**

1. `dev` (`libusb_device *`)

**Retour**: `uint8_t`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdGetPortNumbers

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 22)
- Édition de liens: aucun stub
- NID: `IaO6cDYxuWU`

```c
int32_t sceUsbdGetPortNumbers(libusb_device *dev, uint8_t *port_numbers, int32_t port_numbers_len);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `port_numbers` (`uint8_t *`)
3. `port_numbers_len` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d

### sceUsbdGetMaxPacketSize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 23)
- Édition de liens: `-lSceUsbd`
- NID: `YJ0cMAlLuxQ`

```c
int32_t sceUsbdGetMaxPacketSize(libusb_device *dev, unsigned char endpoint);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `endpoint` (`unsigned char`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetMaxIsoPacketSize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 24)
- Édition de liens: `-lSceUsbd`
- NID: `nuIRlpbxauM`

```c
int32_t sceUsbdGetMaxIsoPacketSize(libusb_device *dev, unsigned char endpoint);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `endpoint` (`unsigned char`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDeviceSpeed

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 25)
- Édition de liens: `-lSceUsbd`
- NID: `e1UWb8cWPJM`

```c
int32_t sceUsbdGetDeviceSpeed(libusb_device *dev);
```

**Paramètres**

1. `dev` (`libusb_device *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDeviceDescriptor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 27)
- Édition de liens: `-lSceUsbd`
- NID: `bhomgbiQgeo`

```c
int32_t sceUsbdGetDeviceDescriptor(libusb_device *dev, struct libusb_device_descriptor *config);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `config` (`struct libusb_device_descriptor *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetActiveConfigDescriptor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 28)
- Édition de liens: `-lSceUsbd`
- NID: `S1o1C6yOt5g`

```c
int32_t sceUsbdGetActiveConfigDescriptor(libusb_device *dev, struct libusb_config_descriptor **config);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `config` (`struct libusb_config_descriptor **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetConfigDescriptor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 29)
- Édition de liens: `-lSceUsbd`
- NID: `Dkm5qe8j3XE`

```c
int32_t sceUsbdGetConfigDescriptor(libusb_device *dev, uint8_t config_index, struct libusb_config_descriptor **config);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `config_index` (`uint8_t`)
3. `config` (`struct libusb_config_descriptor **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetConfigDescriptorByValue

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 30)
- Édition de liens: `-lSceUsbd`
- NID: `GQsAVJuy8gM`

```c
int32_t sceUsbdGetConfigDescriptorByValue(libusb_device *dev, uint8_t bConfigurationValue, struct libusb_config_descriptor **config);
```

**Paramètres**

1. `dev` (`libusb_device *`)
2. `bConfigurationValue` (`uint8_t`)
3. `config` (`struct libusb_config_descriptor **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFreeConfigDescriptor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 31)
- Édition de liens: `-lSceUsbd`
- NID: `Hvd3S--n25w`

```c
int32_t sceUsbdFreeConfigDescriptor(struct libusb_config_descriptor *config);
```

**Paramètres**

1. `config` (`struct libusb_config_descriptor *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDevice

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 33)
- Édition de liens: `-lSceUsbd`
- NID: `rsl9KQ-agyA`

```c
libusb_device *sceUsbdGetDevice(libusb_device_handle *dev_handle);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)

**Retour**: `libusb_device *`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdGetConfiguration

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 34)
- Édition de liens: `-lSceUsbd`
- NID: `L7FoTZp3bZs`

```c
int32_t sceUsbdGetConfiguration(libusb_device_handle *dev_handle, int32_t *config);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `config` (`int32_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdSetConfiguration

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 35)
- Édition de liens: `-lSceUsbd`
- NID: `FhU9oYrbXoA`

```c
int32_t sceUsbdSetConfiguration(libusb_device_handle *dev_handle, int32_t configuration);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `configuration` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdResetDevice

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 36)
- Édition de liens: `-lSceUsbd`
- NID: `hvMn0QJXj5g`

```c
int32_t sceUsbdResetDevice(libusb_device_handle *dev_handle);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdCheckConnected

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 37)
- Édition de liens: `-lSceUsbd`
- NID: `MlW6deWfPp0`

```c
int32_t sceUsbdCheckConnected(libusb_device_handle *dev_handle);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdClose

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 38)
- Édition de liens: `-lSceUsbd`
- NID: `HarYYlaFGJY`

```c
void sceUsbdClose(libusb_device_handle *dev_handle);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdGetDescriptor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 40)
- Édition de liens: `-lSceUsbd`
- NID: `-JBoEtvTxvA`

```c
int32_t sceUsbdGetDescriptor(libusb_device_handle *dev_handle, uint8_t desc_type, uint8_t desc_index, unsigned char *data, int32_t length);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `desc_type` (`uint8_t`)
3. `desc_index` (`uint8_t`)
4. `data` (`unsigned char *`)
5. `length` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetStringDescriptor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 41)
- Édition de liens: `-lSceUsbd`
- NID: `g2oYm1DitDg`

```c
int32_t sceUsbdGetStringDescriptor(libusb_device_handle *dev_handle, uint8_t desc_index, uint16_t langid, unsigned char *data, int32_t length);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `desc_index` (`uint8_t`)
3. `langid` (`uint16_t`)
4. `data` (`unsigned char *`)
5. `length` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetStringDescriptorAscii

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 42)
- Édition de liens: `-lSceUsbd`
- NID: `t4gUfGsjk+g`

```c
int32_t sceUsbdGetStringDescriptorAscii(libusb_device_handle *dev_handle, uint8_t desc_index, uint16_t langid, unsigned char *data, int32_t length);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `desc_index` (`uint8_t`)
3. `langid` (`uint16_t`)
4. `data` (`unsigned char *`)
5. `length` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdClaimInterface

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 44)
- Édition de liens: `-lSceUsbd`
- NID: `AE+mHBHneyk`

```c
int32_t sceUsbdClaimInterface(libusb_device_handle *dev_handle, int32_t interface_number);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `interface_number` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdReleaseInterface

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 45)
- Édition de liens: `-lSceUsbd`
- NID: `REfUTmTchMw`

```c
int32_t sceUsbdReleaseInterface(libusb_device_handle *dev_handle, int32_t interface_number);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `interface_number` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdSetInterfaceAltSetting

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 46)
- Édition de liens: `-lSceUsbd`
- NID: `DVCQW9o+ki0`

```c
int32_t sceUsbdSetInterfaceAltSetting(libusb_device_handle *dev_handle, int32_t interface_number, int32_t alternate_setting);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `interface_number` (`int32_t`)
3. `alternate_setting` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdControlTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 48)
- Édition de liens: `-lSceUsbd`
- NID: `RRKFcKQ1Ka4`

```c
int32_t sceUsbdControlTransfer(libusb_device_handle *dev_handle, uint8_t bmRequestType, uint8_t bRequest, uint16_t wValue, uint16_t wIndex, unsigned char *data, uint16_t wLength, uint32_t timeout);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `bmRequestType` (`uint8_t`)
3. `bRequest` (`uint8_t`)
4. `wValue` (`uint16_t`)
5. `wIndex` (`uint16_t`)
6. `data` (`unsigned char *`)
7. `wLength` (`uint16_t`)
8. `timeout` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdBulkTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 49)
- Édition de liens: `-lSceUsbd`
- NID: `fotb7DzeHYw`

```c
int32_t sceUsbdBulkTransfer(libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *data, int32_t length, int32_t *transferred, uint32_t timeout);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `endpoint` (`unsigned char`)
3. `data` (`unsigned char *`)
4. `length` (`int32_t`)
5. `transferred` (`int32_t *`)
6. `timeout` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdInterruptTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 50)
- Édition de liens: `-lSceUsbd`
- NID: `rxi1nCOKWc8`

```c
int32_t sceUsbdInterruptTransfer(libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *data, int32_t length, int32_t *transferred, uint32_t timeout);
```

**Paramètres**

1. `dev_handle` (`libusb_device_handle *`)
2. `endpoint` (`unsigned char`)
3. `data` (`unsigned char *`)
4. `length` (`int32_t`)
5. `transferred` (`int32_t *`)
6. `timeout` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdAllocTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 52)
- Édition de liens: `-lSceUsbd`
- NID: `0ktE1PhzGFU`

```c
struct libusb_transfer *sceUsbdAllocTransfer(int32_t iso_packets);
```

**Paramètres**

1. `iso_packets` (`int32_t`)

**Retour**: `struct libusb_transfer *`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFreeTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 53)
- Édition de liens: `-lSceUsbd`
- NID: `-sgi7EeLSO8`

```c
void sceUsbdFreeTransfer(struct libusb_transfer *transfer);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdSubmitTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 54)
- Édition de liens: `-lSceUsbd`
- NID: `L0EHgZZNVas`

```c
int32_t sceUsbdSubmitTransfer(struct libusb_transfer *transfer);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdCancelTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 55)
- Édition de liens: `-lSceUsbd`
- NID: `-KNh1VFIzlM`

```c
int32_t sceUsbdCancelTransfer(struct libusb_transfer *transfer);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdControlTransferGetData

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 57)
- Édition de liens: `-lSceUsbd`
- NID: `XUWtxI31YEY`

```c
unsigned char *sceUsbdControlTransferGetData(struct libusb_transfer *transfer);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)

**Retour**: `unsigned char *`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdControlTransferGetSetup

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 58)
- Édition de liens: `-lSceUsbd`
- NID: `SEdQo8CFmus`

```c
struct libusb_control_setup *sceUsbdControlTransferGetSetup(struct libusb_transfer *transfer);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)

**Retour**: `struct libusb_control_setup *`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdFillControlSetup

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 59)
- Édition de liens: `-lSceUsbd`
- NID: `8KrqbaaPkE0`

```c
void sceUsbdFillControlSetup(unsigned char *buffer, uint8_t bmRequestType, uint8_t bRequest, uint16_t wValue, uint16_t wIndex, uint16_t wLength);
```

**Paramètres**

1. `buffer` (`unsigned char *`)
2. `bmRequestType` (`uint8_t`)
3. `bRequest` (`uint8_t`)
4. `wValue` (`uint16_t`)
5. `wIndex` (`uint16_t`)
6. `wLength` (`uint16_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: afa030d, 4250bf6

### sceUsbdFillControlTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 60)
- Édition de liens: `-lSceUsbd`
- NID: `7VGfMerK6m0`

```c
void sceUsbdFillControlTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char *buffer, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `buffer` (`unsigned char *`)
4. `callback` (`libusb_transfer_cb_fn`)
5. `user_data` (`void *`)
6. `timeout` (`uint32_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFillBulkTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 61)
- Édition de liens: `-lSceUsbd`
- NID: `oHCade-0qQ0`

```c
void sceUsbdFillBulkTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *buffer, int32_t length, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `endpoint` (`unsigned char`)
4. `buffer` (`unsigned char *`)
5. `length` (`int32_t`)
6. `callback` (`libusb_transfer_cb_fn`)
7. `user_data` (`void *`)
8. `timeout` (`uint32_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFillInterruptTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 62)
- Édition de liens: `-lSceUsbd`
- NID: `t3J5pXxhJlI`

```c
void sceUsbdFillInterruptTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *buffer, int32_t length, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `endpoint` (`unsigned char`)
4. `buffer` (`unsigned char *`)
5. `length` (`int32_t`)
6. `callback` (`libusb_transfer_cb_fn`)
7. `user_data` (`void *`)
8. `timeout` (`uint32_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFillIsoTransfer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 63)
- Édition de liens: `-lSceUsbd`
- NID: `xqmkjHCEOSY`

```c
void sceUsbdFillIsoTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *buffer, int32_t length, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `endpoint` (`unsigned char`)
4. `buffer` (`unsigned char *`)
5. `length` (`int32_t`)
6. `callback` (`libusb_transfer_cb_fn`)
7. `user_data` (`void *`)
8. `timeout` (`uint32_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdSetIsoPacketLengths

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 64)
- Édition de liens: `-lSceUsbd`
- NID: `dJxro8Nzcjk`

```c
void sceUsbdSetIsoPacketLengths(struct libusb_transfer *transfer, uint32_t length);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)
2. `length` (`uint32_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetIsoPacketBuffer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 65)
- Édition de liens: `-lSceUsbd`
- NID: `vokkJ0aDf54`

```c
unsigned char *sceUsbdGetIsoPacketBuffer(struct libusb_transfer *transfer, uint32_t packet);
```

**Paramètres**

1. `transfer` (`struct libusb_transfer *`)
2. `packet` (`uint32_t`)

**Retour**: `unsigned char *`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdHandleEventsTimeout

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Usbd.h` (line 66)
- Édition de liens: `-lSceUsbd`
- NID: `+wU6CGuZcWk`

```c
int32_t sceUsbdHandleEventsTimeout(int32_t *timeval);
```

**Paramètres**

1. `timeval` (`int32_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, afa030d, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Usbd.h)

```text
sceUsbdAttachKernelDriver  BKMEGvfCPyU  -lSceUsbd
sceUsbdClearHalt  3tPPMo4QRdY  -lSceUsbd
sceUsbdDetachKernelDriver  Y5go+ha6eDs  -lSceUsbd
sceUsbdEventHandlerActive  Vw8Hg1CN028  -lSceUsbd
sceUsbdEventHandlingOk  e7gp1xhu6RI  -lSceUsbd
sceUsbdHandleEvents  EkqGLxWC-S0  -lSceUsbd
sceUsbdHandleEventsLocked  rt-WeUGibfg  -lSceUsbd
sceUsbdKernelDriverActive  RLf56F-WjKQ  -lSceUsbd
sceUsbdLockEvents  u9yKks02-rA  -lSceUsbd
sceUsbdLockEventWaiters  AeGaY8JrAV4  -lSceUsbd
sceUsbdRefDevice  U1t1SoJvV-A  -lSceUsbd
sceUsbdTryLockEvents  TcXVGc-LPbQ  -lSceUsbd
sceUsbdUnlockEvents  RA2D9rFH-Uw  -lSceUsbd
sceUsbdUnlockEventWaiters  1DkGvUQYFKI  -lSceUsbd
sceUsbdUnrefDevice  OULgIo1zAsA  -lSceUsbd
sceUsbdWaitForEvent  ys2e9VRBPrY  -lSceUsbd
```

