# orbis/libmonovm.h

```c
#include <orbis/libmonovm.h>
```

## Types (libmonovm.h)

```c
typedef int            gboolean;

typedef int            gint;

typedef unsigned int   guint;

typedef short          gshort;

typedef unsigned short gushort;

typedef long           glong;

typedef unsigned long  gulong;

typedef void *         gpointer;

typedef const void *   gconstpointer;

typedef char           gchar;

typedef unsigned char  guchar;

typedef int8_t              gint8;

typedef uint8_t             guint8;

typedef int16_t             gint16;

typedef uint16_t            guint16;

typedef int32_t             gint32;

typedef uint32_t            guint32;

typedef int64_t             gint64;

typedef uint64_t            guint64;

typedef float               gfloat;

typedef double              gdouble;

typedef uint16_t            gunichar2;

typedef guint32 mono_array_size_t;

typedef gint32 mono_array_lower_bound_t;

typedef int MonoTypeEnum;

struct MonoCustomMod {
	unsigned int required : 1;
	unsigned int token : 31;
};

struct MonoType {
	union {
		MonoClass *klass; /* for VALUETYPE and CLASS */
		MonoType *type;   /* for PTR */
		MonoArrayType *array; /* for ARRAY */
		MonoMethodSignature *method;
		MonoGenericParam *generic_param; /* for VAR and MVAR */
		MonoGenericClass *generic_class; /* for GENERICINST */
	} data;
	unsigned int attrs : 16; /* param attributes or field flags */
	MonoTypeEnum type : 8;
	unsigned int num_mods : 6;  /* max 64 modifiers follow at the end */
	unsigned int byref : 1;
	unsigned int pinned : 1;  /* valid when included in a local var signature */
	MonoCustomMod modifiers[MONO_ZERO_LEN_ARRAY]; /* this may grow */
};

struct MonoClass {
	/* element class for arrays and enum basetype for enums */
	MonoClass *element_class;
	/* used for subtype checks */
	MonoClass *cast_class;

	/* for fast subtype checks */
	MonoClass **supertypes;
	guint16     idepth;

	/* array dimension */
	guint8     rank;

	int        instance_size; /* object instance size */

	USE_UINT8_BIT_FIELD(guint, inited          : 1);
	/* We use init_pending to detect cyclic calls to mono_class_init */
	USE_UINT8_BIT_FIELD(guint, init_pending    : 1);

	/* A class contains static and non static data. Static data can be
	* of the same type as the class itselfs, but it does not influence
	* the instance size of the class. To avoid cyclic calls to
	* mono_class_init (from mono_class_instance_size ()) we first
	* initialise all non static fields. After that we set size_inited
	* to 1, because we know the instance size now. After that we
	* initialise all static fields.
	*/
	USE_UINT8_BIT_FIELD(guint, size_inited     : 1);
	USE_UINT8_BIT_FIELD(guint, valuetype       : 1); /* derives from System.ValueType */
	USE_UINT8_BIT_FIELD(guint, enumtype        : 1); /* derives from System.Enum */
	USE_UINT8_BIT_FIELD(guint, blittable       : 1); /* class is blittable */
	USE_UINT8_BIT_FIELD(guint, unicode         : 1); /* class uses unicode char when marshalled */
	USE_UINT8_BIT_FIELD(guint, wastypebuilder  : 1); /* class was created at runtime from a TypeBuilder */
	/* next byte */
	guint8 min_align;
	/* next byte */
	USE_UINT8_BIT_FIELD(guint, packing_size    : 4);
	USE_UINT8_BIT_FIELD(guint, has_unity_native_intptr : 1); // This class has a IntPtr that points to a native class with an asset reference
	/* still 3 bits free */
	/* next byte */
	USE_UINT8_BIT_FIELD(guint, ghcimpl         : 1); /* class has its own GetHashCode impl */
	USE_UINT8_BIT_FIELD(guint, has_finalize    : 1); /* class has its own Finalize impl */
	USE_UINT8_BIT_FIELD(guint, marshalbyref    : 1); /* class is a MarshalByRefObject */
	USE_UINT8_BIT_FIELD(guint, contextbound    : 1); /* class is a ContextBoundObject */
	USE_UINT8_BIT_FIELD(guint, delegate        : 1); /* class is a Delegate */
	USE_UINT8_BIT_FIELD(guint, gc_descr_inited : 1); /* gc_descr is initialized */
	USE_UINT8_BIT_FIELD(guint, has_cctor       : 1); /* class has a cctor */
	USE_UINT8_BIT_FIELD(guint, has_references  : 1); /* it has GC-tracked references in the instance */
	/* next byte */
	USE_UINT8_BIT_FIELD(guint, has_static_refs : 1); /* it has static fields that are GC-tracked */
	USE_UINT8_BIT_FIELD(guint, no_special_static_fields : 1); /* has no thread/context static fields */
	/* directly or indirectly derives from ComImport attributed class.
	* this means we need to create a proxy for instances of this class
	* for COM Interop. set this flag on loading so all we need is a quick check
	* during object creation rather than having to traverse supertypes
	*/
	USE_UINT8_BIT_FIELD(guint, is_com_object   : 1);
	USE_UINT8_BIT_FIELD(guint, nested_classes_inited : 1); /* Whenever nested_class is initialized */
	USE_UINT8_BIT_FIELD(guint, interfaces_inited : 1); /* interfaces is initialized */
	USE_UINT8_BIT_FIELD(guint, simd_type       : 1); /* class is a simd intrinsic type */
	USE_UINT8_BIT_FIELD(guint, is_generic      : 1); /* class is a generic type definition */
	USE_UINT8_BIT_FIELD(guint, is_inflated     : 1); /* class is a generic instance */

	guint8     exception_type;	/* MONO_EXCEPTION_* */

	/* Additional information about the exception */
	/* Stored as property MONO_CLASS_PROP_EXCEPTION_DATA */
	//void       *exception_data;

	MonoClass  *parent;
	MonoClass  *nested_in;

	MonoImage *image;
	const char *name;
	const char *name_space;

	guint32    type_token;
	int        vtable_size; /* number of slots */

	guint16     interface_count;
	guint16     interface_id;        /* unique inderface id (for interfaces) */
	guint16     max_interface_id;

	guint16     interface_offsets_count;
	MonoClass **interfaces_packed;
	guint16    *interface_offsets_packed;
	guint8     *interface_bitmap;

	MonoClass **interfaces;

	union {
		int class_size; /* size of area for static fields */
		int element_size; /* for array types */
		int generic_param_token; /* for generic param types, both var and mvar */
	} sizes;

	/*
	* From the TypeDef table
	*/
	guint32    flags;
	struct {
		guint32 first, count;
	} field, method;

	/* loaded on demand */
	MonoMarshalType *marshal_info;

	/*
	* Field information: Type and location from object base
	*/
	MonoClassField *fields;

	MonoMethod **methods;

	/* used as the type of the this argument and when passing the arg by value */
	MonoType this_arg;
	MonoType byval_arg;

	MonoGenericClass *generic_class;
	MonoGenericContainer *generic_container;

	void *reflection_info;

	void *gc_descr;

	MonoClassRuntimeInfo *runtime_info;

	/* next element in the class_cache hash list (in MonoImage) */
	MonoClass *next_class_cache;

	/* Generic vtable. Initialized by a call to mono_class_setup_vtable () */
	MonoMethod **vtable;

	/* Rarely used fields of classes */
	MonoClassExt *ext;
};

struct MonoVTable {
	MonoClass  *klass;
	/*
	* According to comments in gc_gcj.h, this should be the second word in
	* the vtable.
	*/
	void *gc_descr;
	MonoDomain *domain;  /* each object/vtable belongs to exactly one domain */
	gpointer    data; /* to store static class data */
	gpointer    type; /* System.Type type for klass */
	guint8     *interface_bitmap;
	guint16     max_interface_id;
	guint8      rank;
	USE_UINT8_BIT_FIELD(guint, remote      : 1); /* class is remotely activated */
	USE_UINT8_BIT_FIELD(guint, initialized : 1); /* cctor has been run */
	USE_UINT8_BIT_FIELD(guint, init_failed : 1); /* cctor execution failed */
	guint32     imt_collisions_bitmap;
	MonoRuntimeGenericContext *runtime_generic_context;
	/* do not add any fields after vtable, the structure is dynamically extended */
	gpointer    vtable[MONO_ZERO_LEN_ARRAY];
};

struct MonoObject {
	MonoVTable *vtable;
	MonoThreadsSync *synchronisation;
};

struct MonoString {
	MonoObject object;
	gint32 length;
	gunichar2 chars[MONO_ZERO_LEN_ARRAY];
};

struct MonoArrayBounds {
	mono_array_size_t length;
	mono_array_lower_bound_t lower_bound;
};

struct MonoArray {
	MonoObject obj;
	/* bounds is NULL for szarrays */
	MonoArrayBounds *bounds;
	/* total number of elements of the array */
	mono_array_size_t max_length;
	double vector[MONO_ZERO_LEN_ARRAY];
};

struct MonoMethod {
	guint16 flags;  /* method flags */
	guint16 iflags; /* method implementation flags */
	guint32 token;
	MonoClass *klass;
	MonoMethodSignature *signature;
	/* name is useful mostly for debugging */
	const char *name;
	/* this is used by the inlining algorithm */
	unsigned int inline_info : 1;
	unsigned int inline_failure : 1;
	unsigned int wrapper_type : 5;
	unsigned int string_ctor : 1;
	unsigned int save_lmf : 1;
	unsigned int dynamic : 1; /* created & destroyed during runtime */
	unsigned int is_generic : 1; /* whenever this is a generic method definition */
	unsigned int is_inflated : 1; /* whether we're a MonoMethodInflated */
	unsigned int skip_visibility : 1; /* whenever to skip JIT visibility checks */
	unsigned int verification_success : 1; /* whether this method has been verified successfully.*/
	/* TODO we MUST get rid of this field, it's an ugly hack nobody is proud of. */
	unsigned int is_mb_open : 1;		/* This is the fully open instantiation of a generic method_builder. Worse than is_tb_open, but it's temporary */
	signed int slot : 17;

	/*
	* If is_generic is TRUE, the generic_container is stored in image->property_hash,
	* using the key MONO_METHOD_PROP_GENERIC_CONTAINER.
	*/
};

typedef void MonoMethodHeader;

struct MonoMethodNormal {
	MonoMethod method;
	MonoMethodHeader *header;
};

struct MonoMethodPInvoke {
	MonoMethod method;
	gpointer addr;
	/* add marshal info */
	guint16 piflags;  /* pinvoke flags */
	guint16 implmap_idx;  /* index into IMPLMAP */
};

struct MonoGenericInst {
	guint id;			/* unique ID for debugging */
	guint type_argc : 22;	/* number of type arguments */
	guint is_open : 1;	/* if this is an open type */
	MonoType *type_argv[MONO_ZERO_LEN_ARRAY];
};

struct MonoGenericContext {
	MonoGenericInst *class_inst;
	MonoGenericInst *method_inst;
};

struct MonoMethodInflated {
	union {
		MonoMethod method;
		MonoMethodNormal normal;
		MonoMethodPInvoke pinvoke;
	} method;
	MonoMethod *declaring;		/* the generic method definition. */
	MonoGenericContext context;	/* The current instantiation */
};
```

## Constantes (libmonovm.h)

```c
#define MONO_ZERO_LEN_ARRAY 1
#define USE_UINT8_BIT_FIELD(type, field) guint8 field
#define USE_UINT8_BIT_FIELD(type, field) type field
#define mono_array_addr(array,type,index) ((type*)mono_array_addr_with_size ((array), sizeof (type), (index)))
#define mono_array_get(array,type,index) ( *(type*)mono_array_addr ((array), type, (index)) )
#define mono_array_set(array,type,index,value) do {	 type *__p = (type *) mono_array_addr ((array), type, (index));	 *__p = (value);	 } while (0)
```

## Fonctions avec prototype (libmonovm.h)

### mono_get_root_domain

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 354)
- Édition de liens: `-lmonosgen`
- NID: `5a8b+s6HtaA`

```c
MonoDomain* mono_get_root_domain();
```

**Retour**: `MonoDomain*`

**Commits ayant modifié la déclaration**: dc17515

### mono_array_new

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 364)
- Édition de liens: `-lmonosgen`
- NID: `t8fZIYwdZUw`

```c
MonoArray* mono_array_new(MonoDomain *domain, MonoClass *eclass, uintptr_t n);
```

**Paramètres**

1. `domain` (`MonoDomain *`)
2. `eclass` (`MonoClass *`)
3. `n` (`uintptr_t`)

**Retour**: `MonoArray*`

**Commits ayant modifié la déclaration**: dc17515

### mono_array_addr_with_size

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 366)
- Édition de liens: `-lmonosgen`
- NID: `vIftfz9WmKw`

```c
char* mono_array_addr_with_size(MonoArray *array, int size, uintptr_t idx);
```

**Paramètres**

1. `array` (`MonoArray *`)
2. `size` (`int`)
3. `idx` (`uintptr_t`)

**Retour**: `char*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_array_length

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 370)
- Édition de liens: `-lmonosgen`
- NID: `ISdpIgzLH4g`

```c
uintptr_t mono_array_length(MonoArray *array);
```

**Paramètres**

1. `array` (`MonoArray *`)

**Retour**: `uintptr_t`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_assembly_get_image

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 372)
- Édition de liens: `-lmonosgen`
- NID: `xP4EC4Sp9GI`

```c
MonoImage* mono_assembly_get_image(MonoAssembly *assembly);
```

**Paramètres**

1. `assembly` (`MonoAssembly *`)

**Retour**: `MonoImage*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_class_from_name

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 376)
- Édition de liens: `-lmonosgen`
- NID: `bzxTZSnnB38`

```c
MonoClass* mono_class_from_name(MonoImage *image, const char* name_space, const char *name);
```

**Paramètres**

1. `image` (`MonoImage *`)
2. `name_space` (`const char*`)
3. `name` (`const char *`)

**Retour**: `MonoClass*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_class_get_method_from_name

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 382)
- Édition de liens: `-lmonosgen`
- NID: `H5IByLixeaI`

```c
MonoMethod* mono_class_get_method_from_name(MonoClass *klass, const char *name, int param_count);
```

**Paramètres**

1. `klass` (`MonoClass *`)
2. `name` (`const char *`)
3. `param_count` (`int`)

**Retour**: `MonoMethod*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_class_get_methods

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 384)
- Édition de liens: `-lmonosgen`
- NID: `LFMU4pwACRQ`

```c
MonoMethod* mono_class_get_methods(MonoClass* klass, void **iter);
```

**Paramètres**

1. `klass` (`MonoClass*`)
2. `iter` (`void **`)

**Retour**: `MonoMethod*`

**Commits ayant modifié la déclaration**: dc17515

### mono_class_get_field_from_name

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 386)
- Édition de liens: `-lmonosgen`
- NID: `m-g4fU+c+yk`

```c
MonoClassField* mono_class_get_field_from_name(MonoClass *klass, const char *name);
```

**Paramètres**

1. `klass` (`MonoClass *`)
2. `name` (`const char *`)

**Retour**: `MonoClassField*`

**Commits ayant modifié la déclaration**: dc17515

### mono_class_get_property_from_name

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 388)
- Édition de liens: `-lmonosgen`
- NID: `KK8Cr0wE81M`

```c
MonoProperty* mono_class_get_property_from_name(MonoClass *klass, const char *name);
```

**Paramètres**

1. `klass` (`MonoClass *`)
2. `name` (`const char *`)

**Retour**: `MonoProperty*`

**Commits ayant modifié la déclaration**: dc17515

### mono_method_get_name

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 390)
- Édition de liens: `-lmonosgen`
- NID: `EhAaiqA7Jgc`

```c
const char* mono_method_get_name(MonoMethod *method);
```

**Paramètres**

1. `method` (`MonoMethod *`)

**Retour**: `const char*`

**Commits ayant modifié la déclaration**: dc17515

### mono_aot_get_method

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 392)
- Édition de liens: `-lmonosgen`
- NID: `6t5G5dYpMVg`

```c
gpointer mono_aot_get_method(MonoDomain *domain, MonoMethod *method);
```

**Paramètres**

1. `domain` (`MonoDomain *`)
2. `method` (`MonoMethod *`)

**Retour**: `gpointer`

**Commits ayant modifié la déclaration**: dc17515

### mono_property_get_get_method

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 394)
- Édition de liens: `-lmonosgen`
- NID: `uzLsJUMjvLY`

```c
MonoMethod* mono_property_get_get_method(MonoProperty *prop);
```

**Paramètres**

1. `prop` (`MonoProperty *`)

**Retour**: `MonoMethod*`

**Commits ayant modifié la déclaration**: dc17515

### mono_property_get_set_method

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 396)
- Édition de liens: `-lmonosgen`
- NID: `BhrEyM1kGW8`

```c
MonoMethod* mono_property_get_set_method(MonoProperty *prop);
```

**Paramètres**

1. `prop` (`MonoProperty *`)

**Retour**: `MonoMethod*`

**Commits ayant modifié la déclaration**: dc17515

### mono_field_set_value

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 398)
- Édition de liens: `-lmonosgen`
- NID: `awXq05OrlHg`

```c
void mono_field_set_value(MonoObject *obj, MonoClassField *field, void *value);
```

**Paramètres**

1. `obj` (`MonoObject *`)
2. `field` (`MonoClassField *`)
3. `value` (`void *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: dc17515

### mono_field_get_value

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 400)
- Édition de liens: `-lmonosgen`
- NID: `mFldq5h75uc`

```c
void mono_field_get_value(MonoObject *obj, MonoClassField *field, void *value);
```

**Paramètres**

1. `obj` (`MonoObject *`)
2. `field` (`MonoClassField *`)
3. `value` (`void *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: dc17515

### mono_field_get_value_object

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 402)
- Édition de liens: `-lmonosgen`
- NID: `5t7pPLGAH60`

```c
MonoObject* mono_field_get_value_object(MonoDomain* domain, MonoClassField *field, MonoObject* value);
```

**Paramètres**

1. `domain` (`MonoDomain*`)
2. `field` (`MonoClassField *`)
3. `value` (`MonoObject*`)

**Retour**: `MonoObject*`

**Commits ayant modifié la déclaration**: 2a54de4

### mono_get_byte_class

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 404)
- Édition de liens: `-lmonosgen`
- NID: `v0GdXLN1MyE`

```c
MonoClass* mono_get_byte_class();
```

**Retour**: `MonoClass*`

**Commits ayant modifié la déclaration**: dc17515

### mono_class_get_type

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 408)
- Édition de liens: `-lmonosgen`
- NID: `v25sGiJRwAA`

```c
MonoType* mono_class_get_type(MonoClass* klass);
```

**Paramètres**

1. `klass` (`MonoClass*`)

**Retour**: `MonoType*`

**Commits ayant modifié la déclaration**: 2a54de4, 4250bf6

### mono_class_inflate_generic_type

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 410)
- Édition de liens: `-lmonosgen`
- NID: `IK1SOe-F4lI`

```c
MonoType* mono_class_inflate_generic_type(MonoType *type, MonoGenericContext *context) /* MONO_DEPRECATED */;
```

**Paramètres**

1. `type` (`MonoType *`)
2. `context` (`MonoGenericContext *`)

**Retour**: `MonoType*`

**Commits ayant modifié la déclaration**: 2a54de4

### mono_class_from_mono_type

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 412)
- Édition de liens: `-lmonosgen`
- NID: `tEMRrONRlXg`

```c
MonoClass* mono_class_from_mono_type(MonoType *type);
```

**Paramètres**

1. `type` (`MonoType *`)

**Retour**: `MonoClass*`

**Commits ayant modifié la déclaration**: 2a54de4

### mono_domain_assembly_open

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 426)
- Édition de liens: `-lmonosgen`
- NID: `dCeihPtadCM`

```c
MonoAssembly* mono_domain_assembly_open(MonoDomain *domain, const char *name);
```

**Paramètres**

1. `domain` (`MonoDomain *`)
2. `name` (`const char *`)

**Retour**: `MonoAssembly*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_runtime_invoke

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 540)
- Édition de liens: `-lmonosgen`
- NID: `pre9BjkyDhs`

```c
MonoObject* mono_runtime_invoke(MonoMethod *method, void *obj, void **params, MonoObject **exc);
```

**Paramètres**

1. `method` (`MonoMethod *`)
2. `obj` (`void *`)
3. `params` (`void **`)
4. `exc` (`MonoObject **`)

**Retour**: `MonoObject*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_string_new

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 568)
- Édition de liens: `-lmonosgen`
- NID: `pXv-WCokNsY`

```c
MonoString* mono_string_new(MonoDomain *domain, const char *text);
```

**Paramètres**

1. `domain` (`MonoDomain *`)
2. `text` (`const char *`)

**Retour**: `MonoString*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_string_to_utf8

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 572)
- Édition de liens: `-lmonosgen`
- NID: `An+I+fbFDzU`

```c
char* mono_string_to_utf8(MonoString *string_obj);
```

**Paramètres**

1. `string_obj` (`MonoString *`)

**Retour**: `char*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_object_unbox

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 576)
- Édition de liens: `-lmonosgen`
- NID: `XhKLZGy+Ymk`

```c
void* mono_object_unbox(MonoObject* obj);
```

**Paramètres**

1. `obj` (`MonoObject*`)

**Retour**: `void*`

**Commits ayant modifié la déclaration**: dc17515

### mono_object_new

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 578)
- Édition de liens: `-lmonosgen`
- NID: `8qk62JS2dG0`

```c
MonoObject* mono_object_new(MonoDomain *domain, MonoClass *Klass);
```

**Paramètres**

1. `domain` (`MonoDomain *`)
2. `Klass` (`MonoClass *`)

**Retour**: `MonoObject*`

**Commits ayant modifié la déclaration**: dc17515

### mono_runtime_object_init

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 580)
- Édition de liens: `-lmonosgen`
- NID: `M0xRdNUa-ks`

```c
void mono_runtime_object_init(MonoObject *this_obj);
```

**Paramètres**

1. `this_obj` (`MonoObject *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: dc17515

### mono_thread_attach

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 582)
- Édition de liens: `-lmonosgen`
- NID: `qqUxjwJzc2I`

```c
MonoThread* mono_thread_attach(MonoDomain *domain);
```

**Paramètres**

1. `domain` (`MonoDomain *`)

**Retour**: `MonoThread*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_thread_current

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 584)
- Édition de liens: `-lmonosgen`
- NID: `uDaa6i4O9xo`

```c
MonoThread* mono_thread_current(void);
```

**Retour**: `MonoThread*`

**Commits ayant modifié la déclaration**: dc17515, 4250bf6

### mono_thread_get_main

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 586)
- Édition de liens: `-lmonosgen`
- NID: `a0W-aTAtW0o`

```c
MonoThread* mono_thread_get_main(void);
```

**Retour**: `MonoThread*`

**Commits ayant modifié la déclaration**: dc17515

### mono_thread_set_main

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 588)
- Édition de liens: `-lmonosgen`
- NID: `I-pl6ntSrYY`

```c
void mono_thread_set_main(MonoThread* thread);
```

**Paramètres**

1. `thread` (`MonoThread*`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: dc17515

### mono_gchandle_new

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 604)
- Édition de liens: `-lmonosgen`
- NID: `baYgb8Y5pic`

```c
guint32 mono_gchandle_new(MonoObject* obj, gboolean pinned);
```

**Paramètres**

1. `obj` (`MonoObject*`)
2. `pinned` (`gboolean`)

**Retour**: `guint32`

**Commits ayant modifié la déclaration**: 2a54de4

### mono_gchandle_get_target

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 606)
- Édition de liens: `-lmonosgen`
- NID: `hhWh0GdO-Io`

```c
MonoObject* mono_gchandle_get_target(guint32 gchandle);
```

**Paramètres**

1. `gchandle` (`guint32`)

**Retour**: `MonoObject*`

**Commits ayant modifié la déclaration**: 2a54de4

### mono_gchandle_free

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 608)
- Édition de liens: `-lmonosgen`
- NID: `rOYUEPXgOqk`

```c
void mono_gchandle_free(guint32 gchandle);
```

**Paramètres**

1. `gchandle` (`guint32`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 2a54de4

### mono_compile_method

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libmonovm.h` (line 610)
- Édition de liens: `-lmonosgen`
- NID: `rD2XyYFMrz0`

```c
gpointer mono_compile_method(MonoMethod *method);
```

**Paramètres**

1. `method` (`MonoMethod *`)

**Retour**: `gpointer`

**Commits ayant modifié la déclaration**: 2a54de4

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (libmonovm.h)

```text
_wapi_fileshare_layout  9RruACE8cEU  -
mini_get_debug_options  TWXUBxNYVN8  -lmonosgen
mono_add_internal_call  -Vt1ihrzI0Q  -lmonosgen
mono_aot_register_module  fQuzHAHmBXI  -lmonosgen
mono_array_element_size  YCSHm7zyma4  -lmonosgen
mono_assembly_open_full  uT-4nK3GPew  -lmonosgen
mono_class_get_element_class  POgR2HblAXE  -lmonosgen
mono_class_get_fields  mFyV2XDaJyU  -lmonosgen
mono_class_get_nesting_type  wEBJdtyV-Zg  -lmonosgen
mono_config_parse  O1ecX4iuwO8  -lmonosgen
mono_debug_init  VhWBqIWDSj4  -lmonosgen
mono_debugger_agent_parse_options  IfAIT0GGlwI  -lmonosgen
mono_delegate_free_ftnptr  aS8lb9rbDUA  -lmonosgen
mono_delegate_to_ftnptr  ymDMCu+TZMk  -lmonosgen
mono_dl_fallback_register  Wufu-c6ksJc  -lmonosgen
mono_domain_get  iAlTedwf89k  -lmonosgen
mono_environment_exitcode_get  opkpBy1S9Ek  -lmonosgen
mono_error_cleanup  8fN3lsDFf5c  -lmonosgen
mono_error_init  RDfERQQNKjA  -lmonosgen
mono_error_ok  lDyNoXL7cQA  -lmonosgen
mono_field_get_flags  BYZhwit3CYc  -lmonosgen
mono_field_get_type  fF75EQr-Yh0  -lmonosgen
mono_free  7EU3HpgxcvY  -lmonosgen
mono_gc_collect  WtzOC5HWba0  -lmonosgen
mono_gc_collection_count  vZ700a3Jeq0  -lmonosgen
mono_gc_deregister_root  ofiCRgOQ0vY  -
mono_gc_make_root_descr_user  xMLT-YYz4zo  -
mono_gc_max_generation  kgdHbrqYQUs  -lmonosgen
mono_gc_out_of_memory  DU1GbhkawsE  -lmonosgen
mono_gc_register_root_wbarrier  w+Ln0G-V+0s  -
mono_gc_walk_heap  0tHqMCUcq8g  -lmonosgen
mono_gc_wbarrier_generic_store  0Zp+hEFW1R8  -lmonosgen
mono_get_exception_out_of_memory  -eme44UDv+4  -lmonosgen
mono_get_method  g5IlPCOAT2s  -lmonosgen
mono_get_trampoline_func  vidPiWaBav0  -
mono_image_get_entry_point  WA99GF74vT4  -lmonosgen
mono_jit_cleanup  d18D8z+7GC0  -lmonosgen
mono_jit_exec  HYcBDdfNsxI  -lmonosgen
mono_jit_info_get_code_size  uaSGoo1vVU8  -lmonosgen
mono_jit_info_get_code_start  UmotadC824Y  -lmonosgen
mono_jit_init  zR4ZbbWPTpQ  -lmonosgen
mono_jit_init_version  m3lbV6O14GM  -lmonosgen
mono_jit_parse_options  rL123FrWRGY  -lmonosgen
mono_jit_set_aot_only  T87yshnXkMU  -lmonosgen
mono_loader_lock  lQd8Gb+pKNo  -
mono_loader_unlock  TXBMplXYS-8  -
mono_locks_dump  hHfC5MyvDqU  -lmonosgen
mono_main  jD1d49MK0Qs  -lmonosgen
mono_object_get_class  XGadXf2ePDo  -lmonosgen
mono_object_get_size  V5xjNBpCr6Q  -lmonosgen
mono_privileges_finish_init  Ml2AWsoMI0E  -
mono_profiler_install  ldLepR7R76Q  -lmonosgen
mono_profiler_install_allocation  L1b+hssANP8  -lmonosgen
mono_profiler_install_class  4Bc9qxY6JOw  -lmonosgen
mono_profiler_install_enter_leave  cwPLYlAqpGY  -lmonosgen
mono_profiler_install_exception  gUGtCftPWjg  -lmonosgen
mono_profiler_install_gc  U12ian2FKBo  -lmonosgen
mono_profiler_install_gc_moves  yHNzl5vZB0k  -lmonosgen
mono_profiler_install_gc_roots  r4bOmdTOkfs  -lmonosgen
mono_profiler_install_jit_compile  uKl2mNtDE6o  -lmonosgen
mono_profiler_install_jit_end  RQ4bTUpHI9I  -lmonosgen
mono_profiler_install_module  Ybqebr7v8-Y  -lmonosgen
mono_profiler_install_monitor  4kiUonWDBLU  -lmonosgen
mono_profiler_install_runtime_initialized  VOzeHL04Ws0  -lmonosgen
mono_profiler_install_statistical  ZRqxGlHZaAM  -lmonosgen
mono_profiler_install_thread  kfW9CB2uj9g  -lmonosgen
mono_profiler_install_thread_name  vk4wujfGsQs  -lmonosgen
mono_profiler_load  jdq6RpvPDvE  -lmonosgen
mono_profiler_set_events  FdOpdRczylg  -lmonosgen
mono_raise_exception  9z6cz7NgsDA  -lmonosgen
mono_register_bundled_assemblies  8jjT5Fq1up4  -lmonosgen
mono_runtime_quit  pBzKTiHMFzA  -lmonosgen
mono_runtime_resource_limit  WBzT8xAJYuo  -lmonosgen
mono_runtime_resource_set_callback  EDr5p3jshJ0  -lmonosgen
mono_runtime_run_main  DaAUUF+1JfU  -lmonosgen
mono_runtime_set_shutting_down  4gh3IM9SXw8  -lmonosgen
mono_security_enable_core_clr  sfT5pcH7Oic  -lmonosgen
mono_security_set_core_clr_platform_callback  2vCEhtrehN4  -lmonosgen
mono_set_assemblies_path  8GjM2JWuepQ  -lmonosgen
mono_set_dirs  WqHfqjSXV0k  -lmonosgen
mono_stack_walk_no_il  8LR9hvg3nEI  -lmonosgen
mono_string_chars  KrITF2YFQH0  -lmonosgen
mono_string_from_utf16  tyqgy-e1ipo  -lmonosgen
mono_string_length  qrLv6QEOWhA  -lmonosgen
mono_string_new_wrapper  dNdtjq0c3K0  -lmonosgen
mono_string_to_utf8_checked  iGht1d+2tOw  -lmonosgen
mono_thread_detach  1gfowbDUZAI  -lmonosgen
mono_thread_suspend_all_other_threads  VyZfeEo8tqc  -lmonosgen
mono_threads_set_default_stacksize  Ci16P2r8vac  -lmonosgen
mono_threads_set_shutting_down  3BjB1psEx8s  -lmonosgen
mono_type_get_class  lOZmPXxNoYY  -lmonosgen
mono_type_get_type  KdsYslQfES8  -lmonosgen
mono_unhandled_exception  8YkVumKhds4  -lmonosgen
```

