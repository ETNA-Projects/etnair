
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Roles
 * 
 */
export type Roles = $Result.DefaultSelection<Prisma.$RolesPayload>
/**
 * Model Availability
 * 
 */
export type Availability = $Result.DefaultSelection<Prisma.$AvailabilityPayload>
/**
 * Model Bookings
 * 
 */
export type Bookings = $Result.DefaultSelection<Prisma.$BookingsPayload>
/**
 * Model ListingImages
 * 
 */
export type ListingImages = $Result.DefaultSelection<Prisma.$ListingImagesPayload>
/**
 * Model Listings
 * 
 */
export type Listings = $Result.DefaultSelection<Prisma.$ListingsPayload>
/**
 * Model Reviews
 * 
 */
export type Reviews = $Result.DefaultSelection<Prisma.$ReviewsPayload>
/**
 * Model UserRole
 * 
 */
export type UserRole = $Result.DefaultSelection<Prisma.$UserRolePayload>
/**
 * Model Users
 * 
 */
export type Users = $Result.DefaultSelection<Prisma.$UsersPayload>
/**
 * Model RefreshToken
 * 
 */
export type RefreshToken = $Result.DefaultSelection<Prisma.$RefreshTokenPayload>
/**
 * Model ResetToken
 * 
 */
export type ResetToken = $Result.DefaultSelection<Prisma.$ResetTokenPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const bookingstatus: {
  confirmed: 'confirmed',
  pending: 'pending',
  cancelled: 'cancelled'
};

export type bookingstatus = (typeof bookingstatus)[keyof typeof bookingstatus]


export const listingstatus: {
  draft: 'draft',
  published: 'published',
  archived: 'archived'
};

export type listingstatus = (typeof listingstatus)[keyof typeof listingstatus]


export const propertytype: {
  apartment: 'apartment',
  house: 'house',
  studio: 'studio'
};

export type propertytype = (typeof propertytype)[keyof typeof propertytype]

}

export type bookingstatus = $Enums.bookingstatus

export const bookingstatus: typeof $Enums.bookingstatus

export type listingstatus = $Enums.listingstatus

export const listingstatus: typeof $Enums.listingstatus

export type propertytype = $Enums.propertytype

export const propertytype: typeof $Enums.propertytype

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Roles
 * const roles = await prisma.roles.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Roles
   * const roles = await prisma.roles.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.roles`: Exposes CRUD operations for the **Roles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.roles.findMany()
    * ```
    */
  get roles(): Prisma.RolesDelegate<ExtArgs>;

  /**
   * `prisma.availability`: Exposes CRUD operations for the **Availability** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Availabilities
    * const availabilities = await prisma.availability.findMany()
    * ```
    */
  get availability(): Prisma.AvailabilityDelegate<ExtArgs>;

  /**
   * `prisma.bookings`: Exposes CRUD operations for the **Bookings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Bookings
    * const bookings = await prisma.bookings.findMany()
    * ```
    */
  get bookings(): Prisma.BookingsDelegate<ExtArgs>;

  /**
   * `prisma.listingImages`: Exposes CRUD operations for the **ListingImages** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ListingImages
    * const listingImages = await prisma.listingImages.findMany()
    * ```
    */
  get listingImages(): Prisma.ListingImagesDelegate<ExtArgs>;

  /**
   * `prisma.listings`: Exposes CRUD operations for the **Listings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Listings
    * const listings = await prisma.listings.findMany()
    * ```
    */
  get listings(): Prisma.ListingsDelegate<ExtArgs>;

  /**
   * `prisma.reviews`: Exposes CRUD operations for the **Reviews** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reviews
    * const reviews = await prisma.reviews.findMany()
    * ```
    */
  get reviews(): Prisma.ReviewsDelegate<ExtArgs>;

  /**
   * `prisma.userRole`: Exposes CRUD operations for the **UserRole** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserRoles
    * const userRoles = await prisma.userRole.findMany()
    * ```
    */
  get userRole(): Prisma.UserRoleDelegate<ExtArgs>;

  /**
   * `prisma.users`: Exposes CRUD operations for the **Users** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.users.findMany()
    * ```
    */
  get users(): Prisma.UsersDelegate<ExtArgs>;

  /**
   * `prisma.refreshToken`: Exposes CRUD operations for the **RefreshToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RefreshTokens
    * const refreshTokens = await prisma.refreshToken.findMany()
    * ```
    */
  get refreshToken(): Prisma.RefreshTokenDelegate<ExtArgs>;

  /**
   * `prisma.resetToken`: Exposes CRUD operations for the **ResetToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResetTokens
    * const resetTokens = await prisma.resetToken.findMany()
    * ```
    */
  get resetToken(): Prisma.ResetTokenDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.0.1
   * Query Engine version: 5dbef10bdbfb579e07d35cc85fb1518d357cb99e
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Roles: 'Roles',
    Availability: 'Availability',
    Bookings: 'Bookings',
    ListingImages: 'ListingImages',
    Listings: 'Listings',
    Reviews: 'Reviews',
    UserRole: 'UserRole',
    Users: 'Users',
    RefreshToken: 'RefreshToken',
    ResetToken: 'ResetToken'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "roles" | "availability" | "bookings" | "listingImages" | "listings" | "reviews" | "userRole" | "users" | "refreshToken" | "resetToken"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Roles: {
        payload: Prisma.$RolesPayload<ExtArgs>
        fields: Prisma.RolesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RolesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RolesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>
          }
          findFirst: {
            args: Prisma.RolesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RolesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>
          }
          findMany: {
            args: Prisma.RolesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>[]
          }
          create: {
            args: Prisma.RolesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>
          }
          createMany: {
            args: Prisma.RolesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RolesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>[]
          }
          delete: {
            args: Prisma.RolesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>
          }
          update: {
            args: Prisma.RolesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>
          }
          deleteMany: {
            args: Prisma.RolesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RolesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RolesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolesPayload>
          }
          aggregate: {
            args: Prisma.RolesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoles>
          }
          groupBy: {
            args: Prisma.RolesGroupByArgs<ExtArgs>
            result: $Utils.Optional<RolesGroupByOutputType>[]
          }
          count: {
            args: Prisma.RolesCountArgs<ExtArgs>
            result: $Utils.Optional<RolesCountAggregateOutputType> | number
          }
        }
      }
      Availability: {
        payload: Prisma.$AvailabilityPayload<ExtArgs>
        fields: Prisma.AvailabilityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AvailabilityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AvailabilityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>
          }
          findFirst: {
            args: Prisma.AvailabilityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AvailabilityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>
          }
          findMany: {
            args: Prisma.AvailabilityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>[]
          }
          create: {
            args: Prisma.AvailabilityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>
          }
          createMany: {
            args: Prisma.AvailabilityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AvailabilityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>[]
          }
          delete: {
            args: Prisma.AvailabilityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>
          }
          update: {
            args: Prisma.AvailabilityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>
          }
          deleteMany: {
            args: Prisma.AvailabilityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AvailabilityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AvailabilityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvailabilityPayload>
          }
          aggregate: {
            args: Prisma.AvailabilityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAvailability>
          }
          groupBy: {
            args: Prisma.AvailabilityGroupByArgs<ExtArgs>
            result: $Utils.Optional<AvailabilityGroupByOutputType>[]
          }
          count: {
            args: Prisma.AvailabilityCountArgs<ExtArgs>
            result: $Utils.Optional<AvailabilityCountAggregateOutputType> | number
          }
        }
      }
      Bookings: {
        payload: Prisma.$BookingsPayload<ExtArgs>
        fields: Prisma.BookingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BookingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BookingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>
          }
          findFirst: {
            args: Prisma.BookingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BookingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>
          }
          findMany: {
            args: Prisma.BookingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>[]
          }
          create: {
            args: Prisma.BookingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>
          }
          createMany: {
            args: Prisma.BookingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BookingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>[]
          }
          delete: {
            args: Prisma.BookingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>
          }
          update: {
            args: Prisma.BookingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>
          }
          deleteMany: {
            args: Prisma.BookingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BookingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BookingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingsPayload>
          }
          aggregate: {
            args: Prisma.BookingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBookings>
          }
          groupBy: {
            args: Prisma.BookingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<BookingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.BookingsCountArgs<ExtArgs>
            result: $Utils.Optional<BookingsCountAggregateOutputType> | number
          }
        }
      }
      ListingImages: {
        payload: Prisma.$ListingImagesPayload<ExtArgs>
        fields: Prisma.ListingImagesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ListingImagesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ListingImagesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>
          }
          findFirst: {
            args: Prisma.ListingImagesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ListingImagesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>
          }
          findMany: {
            args: Prisma.ListingImagesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>[]
          }
          create: {
            args: Prisma.ListingImagesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>
          }
          createMany: {
            args: Prisma.ListingImagesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ListingImagesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>[]
          }
          delete: {
            args: Prisma.ListingImagesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>
          }
          update: {
            args: Prisma.ListingImagesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>
          }
          deleteMany: {
            args: Prisma.ListingImagesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ListingImagesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ListingImagesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingImagesPayload>
          }
          aggregate: {
            args: Prisma.ListingImagesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateListingImages>
          }
          groupBy: {
            args: Prisma.ListingImagesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ListingImagesGroupByOutputType>[]
          }
          count: {
            args: Prisma.ListingImagesCountArgs<ExtArgs>
            result: $Utils.Optional<ListingImagesCountAggregateOutputType> | number
          }
        }
      }
      Listings: {
        payload: Prisma.$ListingsPayload<ExtArgs>
        fields: Prisma.ListingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ListingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ListingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>
          }
          findFirst: {
            args: Prisma.ListingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ListingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>
          }
          findMany: {
            args: Prisma.ListingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>[]
          }
          create: {
            args: Prisma.ListingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>
          }
          createMany: {
            args: Prisma.ListingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ListingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>[]
          }
          delete: {
            args: Prisma.ListingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>
          }
          update: {
            args: Prisma.ListingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>
          }
          deleteMany: {
            args: Prisma.ListingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ListingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ListingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingsPayload>
          }
          aggregate: {
            args: Prisma.ListingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateListings>
          }
          groupBy: {
            args: Prisma.ListingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ListingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ListingsCountArgs<ExtArgs>
            result: $Utils.Optional<ListingsCountAggregateOutputType> | number
          }
        }
      }
      Reviews: {
        payload: Prisma.$ReviewsPayload<ExtArgs>
        fields: Prisma.ReviewsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReviewsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReviewsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>
          }
          findFirst: {
            args: Prisma.ReviewsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReviewsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>
          }
          findMany: {
            args: Prisma.ReviewsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>[]
          }
          create: {
            args: Prisma.ReviewsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>
          }
          createMany: {
            args: Prisma.ReviewsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReviewsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>[]
          }
          delete: {
            args: Prisma.ReviewsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>
          }
          update: {
            args: Prisma.ReviewsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>
          }
          deleteMany: {
            args: Prisma.ReviewsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReviewsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ReviewsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewsPayload>
          }
          aggregate: {
            args: Prisma.ReviewsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReviews>
          }
          groupBy: {
            args: Prisma.ReviewsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReviewsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReviewsCountArgs<ExtArgs>
            result: $Utils.Optional<ReviewsCountAggregateOutputType> | number
          }
        }
      }
      UserRole: {
        payload: Prisma.$UserRolePayload<ExtArgs>
        fields: Prisma.UserRoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserRoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserRoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>
          }
          findFirst: {
            args: Prisma.UserRoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserRoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>
          }
          findMany: {
            args: Prisma.UserRoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>[]
          }
          create: {
            args: Prisma.UserRoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>
          }
          createMany: {
            args: Prisma.UserRoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserRoleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>[]
          }
          delete: {
            args: Prisma.UserRoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>
          }
          update: {
            args: Prisma.UserRoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>
          }
          deleteMany: {
            args: Prisma.UserRoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserRoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserRoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserRolePayload>
          }
          aggregate: {
            args: Prisma.UserRoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserRole>
          }
          groupBy: {
            args: Prisma.UserRoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserRoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserRoleCountArgs<ExtArgs>
            result: $Utils.Optional<UserRoleCountAggregateOutputType> | number
          }
        }
      }
      Users: {
        payload: Prisma.$UsersPayload<ExtArgs>
        fields: Prisma.UsersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          findFirst: {
            args: Prisma.UsersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          findMany: {
            args: Prisma.UsersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>[]
          }
          create: {
            args: Prisma.UsersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          createMany: {
            args: Prisma.UsersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsersCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>[]
          }
          delete: {
            args: Prisma.UsersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          update: {
            args: Prisma.UsersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          deleteMany: {
            args: Prisma.UsersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UsersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          aggregate: {
            args: Prisma.UsersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsers>
          }
          groupBy: {
            args: Prisma.UsersGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsersGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsersCountArgs<ExtArgs>
            result: $Utils.Optional<UsersCountAggregateOutputType> | number
          }
        }
      }
      RefreshToken: {
        payload: Prisma.$RefreshTokenPayload<ExtArgs>
        fields: Prisma.RefreshTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RefreshTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RefreshTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findFirst: {
            args: Prisma.RefreshTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RefreshTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findMany: {
            args: Prisma.RefreshTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          create: {
            args: Prisma.RefreshTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          createMany: {
            args: Prisma.RefreshTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RefreshTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          delete: {
            args: Prisma.RefreshTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          update: {
            args: Prisma.RefreshTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          deleteMany: {
            args: Prisma.RefreshTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RefreshTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RefreshTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          aggregate: {
            args: Prisma.RefreshTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefreshToken>
          }
          groupBy: {
            args: Prisma.RefreshTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.RefreshTokenCountArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenCountAggregateOutputType> | number
          }
        }
      }
      ResetToken: {
        payload: Prisma.$ResetTokenPayload<ExtArgs>
        fields: Prisma.ResetTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResetTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResetTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>
          }
          findFirst: {
            args: Prisma.ResetTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResetTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>
          }
          findMany: {
            args: Prisma.ResetTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>[]
          }
          create: {
            args: Prisma.ResetTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>
          }
          createMany: {
            args: Prisma.ResetTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResetTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>[]
          }
          delete: {
            args: Prisma.ResetTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>
          }
          update: {
            args: Prisma.ResetTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>
          }
          deleteMany: {
            args: Prisma.ResetTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResetTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ResetTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResetTokenPayload>
          }
          aggregate: {
            args: Prisma.ResetTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResetToken>
          }
          groupBy: {
            args: Prisma.ResetTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResetTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResetTokenCountArgs<ExtArgs>
            result: $Utils.Optional<ResetTokenCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type RolesCountOutputType
   */

  export type RolesCountOutputType = {
    userRoles: number
  }

  export type RolesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    userRoles?: boolean | RolesCountOutputTypeCountUserRolesArgs
  }

  // Custom InputTypes
  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RolesCountOutputType
     */
    select?: RolesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeCountUserRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserRoleWhereInput
  }


  /**
   * Count Type ListingsCountOutputType
   */

  export type ListingsCountOutputType = {
    availabilities: number
    bookings: number
    images: number
    reviews: number
  }

  export type ListingsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    availabilities?: boolean | ListingsCountOutputTypeCountAvailabilitiesArgs
    bookings?: boolean | ListingsCountOutputTypeCountBookingsArgs
    images?: boolean | ListingsCountOutputTypeCountImagesArgs
    reviews?: boolean | ListingsCountOutputTypeCountReviewsArgs
  }

  // Custom InputTypes
  /**
   * ListingsCountOutputType without action
   */
  export type ListingsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingsCountOutputType
     */
    select?: ListingsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ListingsCountOutputType without action
   */
  export type ListingsCountOutputTypeCountAvailabilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AvailabilityWhereInput
  }

  /**
   * ListingsCountOutputType without action
   */
  export type ListingsCountOutputTypeCountBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingsWhereInput
  }

  /**
   * ListingsCountOutputType without action
   */
  export type ListingsCountOutputTypeCountImagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingImagesWhereInput
  }

  /**
   * ListingsCountOutputType without action
   */
  export type ListingsCountOutputTypeCountReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewsWhereInput
  }


  /**
   * Count Type UsersCountOutputType
   */

  export type UsersCountOutputType = {
    createdBookings: number
    updatedBookings: number
    userBookings: number
    createdListingImages: number
    updatedListingImages: number
    createdListings: number
    updatedListings: number
    createdReviews: number
    updatedReviews: number
    userReviews: number
    createdRoles: number
    updatedRoles: number
    createdUserRoles: number
    updatedUserRoles: number
    userRoles: number
    createdUsers: number
    updatedUsers: number
    refreshToken: number
    resetToken: number
  }

  export type UsersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBookings?: boolean | UsersCountOutputTypeCountCreatedBookingsArgs
    updatedBookings?: boolean | UsersCountOutputTypeCountUpdatedBookingsArgs
    userBookings?: boolean | UsersCountOutputTypeCountUserBookingsArgs
    createdListingImages?: boolean | UsersCountOutputTypeCountCreatedListingImagesArgs
    updatedListingImages?: boolean | UsersCountOutputTypeCountUpdatedListingImagesArgs
    createdListings?: boolean | UsersCountOutputTypeCountCreatedListingsArgs
    updatedListings?: boolean | UsersCountOutputTypeCountUpdatedListingsArgs
    createdReviews?: boolean | UsersCountOutputTypeCountCreatedReviewsArgs
    updatedReviews?: boolean | UsersCountOutputTypeCountUpdatedReviewsArgs
    userReviews?: boolean | UsersCountOutputTypeCountUserReviewsArgs
    createdRoles?: boolean | UsersCountOutputTypeCountCreatedRolesArgs
    updatedRoles?: boolean | UsersCountOutputTypeCountUpdatedRolesArgs
    createdUserRoles?: boolean | UsersCountOutputTypeCountCreatedUserRolesArgs
    updatedUserRoles?: boolean | UsersCountOutputTypeCountUpdatedUserRolesArgs
    userRoles?: boolean | UsersCountOutputTypeCountUserRolesArgs
    createdUsers?: boolean | UsersCountOutputTypeCountCreatedUsersArgs
    updatedUsers?: boolean | UsersCountOutputTypeCountUpdatedUsersArgs
    refreshToken?: boolean | UsersCountOutputTypeCountRefreshTokenArgs
    resetToken?: boolean | UsersCountOutputTypeCountResetTokenArgs
  }

  // Custom InputTypes
  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsersCountOutputType
     */
    select?: UsersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUserBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedListingImagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingImagesWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedListingImagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingImagesWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUserReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RolesWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RolesWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedUserRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserRoleWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedUserRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserRoleWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUserRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserRoleWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCreatedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsersWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountUpdatedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsersWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountRefreshTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountResetTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResetTokenWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Roles
   */

  export type AggregateRoles = {
    _count: RolesCountAggregateOutputType | null
    _avg: RolesAvgAggregateOutputType | null
    _sum: RolesSumAggregateOutputType | null
    _min: RolesMinAggregateOutputType | null
    _max: RolesMaxAggregateOutputType | null
  }

  export type RolesAvgAggregateOutputType = {
    id: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type RolesSumAggregateOutputType = {
    id: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type RolesMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type RolesMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type RolesCountAggregateOutputType = {
    id: number
    name: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type RolesAvgAggregateInputType = {
    id?: true
    createdBy?: true
    updatedBy?: true
  }

  export type RolesSumAggregateInputType = {
    id?: true
    createdBy?: true
    updatedBy?: true
  }

  export type RolesMinAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type RolesMaxAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type RolesCountAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type RolesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to aggregate.
     */
    where?: RolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RolesOrderByWithRelationInput | RolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RolesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RolesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RolesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RolesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RolesMaxAggregateInputType
  }

  export type GetRolesAggregateType<T extends RolesAggregateArgs> = {
        [P in keyof T & keyof AggregateRoles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoles[P]>
      : GetScalarType<T[P], AggregateRoles[P]>
  }




  export type RolesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RolesWhereInput
    orderBy?: RolesOrderByWithAggregationInput | RolesOrderByWithAggregationInput[]
    by: RolesScalarFieldEnum[] | RolesScalarFieldEnum
    having?: RolesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RolesCountAggregateInputType | true
    _avg?: RolesAvgAggregateInputType
    _sum?: RolesSumAggregateInputType
    _min?: RolesMinAggregateInputType
    _max?: RolesMaxAggregateInputType
  }

  export type RolesGroupByOutputType = {
    id: number
    name: string | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: RolesCountAggregateOutputType | null
    _avg: RolesAvgAggregateOutputType | null
    _sum: RolesSumAggregateOutputType | null
    _min: RolesMinAggregateOutputType | null
    _max: RolesMaxAggregateOutputType | null
  }

  type GetRolesGroupByPayload<T extends RolesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RolesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RolesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RolesGroupByOutputType[P]>
            : GetScalarType<T[P], RolesGroupByOutputType[P]>
        }
      >
    >


  export type RolesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Roles$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Roles$updatedByUserArgs<ExtArgs>
    userRoles?: boolean | Roles$userRolesArgs<ExtArgs>
    _count?: boolean | RolesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["roles"]>

  export type RolesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Roles$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Roles$updatedByUserArgs<ExtArgs>
  }, ExtArgs["result"]["roles"]>

  export type RolesSelectScalar = {
    id?: boolean
    name?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type RolesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Roles$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Roles$updatedByUserArgs<ExtArgs>
    userRoles?: boolean | Roles$userRolesArgs<ExtArgs>
    _count?: boolean | RolesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RolesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Roles$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Roles$updatedByUserArgs<ExtArgs>
  }

  export type $RolesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Roles"
    objects: {
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
      userRoles: Prisma.$UserRolePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string | null
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["roles"]>
    composites: {}
  }

  type RolesGetPayload<S extends boolean | null | undefined | RolesDefaultArgs> = $Result.GetResult<Prisma.$RolesPayload, S>

  type RolesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RolesFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RolesCountAggregateInputType | true
    }

  export interface RolesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Roles'], meta: { name: 'Roles' } }
    /**
     * Find zero or one Roles that matches the filter.
     * @param {RolesFindUniqueArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RolesFindUniqueArgs>(args: SelectSubset<T, RolesFindUniqueArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Roles that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RolesFindUniqueOrThrowArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RolesFindUniqueOrThrowArgs>(args: SelectSubset<T, RolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesFindFirstArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RolesFindFirstArgs>(args?: SelectSubset<T, RolesFindFirstArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Roles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesFindFirstOrThrowArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RolesFindFirstOrThrowArgs>(args?: SelectSubset<T, RolesFindFirstOrThrowArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.roles.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.roles.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rolesWithIdOnly = await prisma.roles.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RolesFindManyArgs>(args?: SelectSubset<T, RolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Roles.
     * @param {RolesCreateArgs} args - Arguments to create a Roles.
     * @example
     * // Create one Roles
     * const Roles = await prisma.roles.create({
     *   data: {
     *     // ... data to create a Roles
     *   }
     * })
     * 
     */
    create<T extends RolesCreateArgs>(args: SelectSubset<T, RolesCreateArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Roles.
     * @param {RolesCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const roles = await prisma.roles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RolesCreateManyArgs>(args?: SelectSubset<T, RolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Roles and returns the data saved in the database.
     * @param {RolesCreateManyAndReturnArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const roles = await prisma.roles.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Roles and only return the `id`
     * const rolesWithIdOnly = await prisma.roles.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RolesCreateManyAndReturnArgs>(args?: SelectSubset<T, RolesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Roles.
     * @param {RolesDeleteArgs} args - Arguments to delete one Roles.
     * @example
     * // Delete one Roles
     * const Roles = await prisma.roles.delete({
     *   where: {
     *     // ... filter to delete one Roles
     *   }
     * })
     * 
     */
    delete<T extends RolesDeleteArgs>(args: SelectSubset<T, RolesDeleteArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Roles.
     * @param {RolesUpdateArgs} args - Arguments to update one Roles.
     * @example
     * // Update one Roles
     * const roles = await prisma.roles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RolesUpdateArgs>(args: SelectSubset<T, RolesUpdateArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Roles.
     * @param {RolesDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.roles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RolesDeleteManyArgs>(args?: SelectSubset<T, RolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const roles = await prisma.roles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RolesUpdateManyArgs>(args: SelectSubset<T, RolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Roles.
     * @param {RolesUpsertArgs} args - Arguments to update or create a Roles.
     * @example
     * // Update or create a Roles
     * const roles = await prisma.roles.upsert({
     *   create: {
     *     // ... data to create a Roles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Roles we want to update
     *   }
     * })
     */
    upsert<T extends RolesUpsertArgs>(args: SelectSubset<T, RolesUpsertArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.roles.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RolesCountArgs>(
      args?: Subset<T, RolesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RolesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RolesAggregateArgs>(args: Subset<T, RolesAggregateArgs>): Prisma.PrismaPromise<GetRolesAggregateType<T>>

    /**
     * Group by Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RolesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RolesGroupByArgs['orderBy'] }
        : { orderBy?: RolesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Roles model
   */
  readonly fields: RolesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Roles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RolesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdByUser<T extends Roles$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, Roles$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    updatedByUser<T extends Roles$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, Roles$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    userRoles<T extends Roles$userRolesArgs<ExtArgs> = {}>(args?: Subset<T, Roles$userRolesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Roles model
   */ 
  interface RolesFieldRefs {
    readonly id: FieldRef<"Roles", 'Int'>
    readonly name: FieldRef<"Roles", 'String'>
    readonly createdAt: FieldRef<"Roles", 'DateTime'>
    readonly createdBy: FieldRef<"Roles", 'Int'>
    readonly updatedAt: FieldRef<"Roles", 'DateTime'>
    readonly updatedBy: FieldRef<"Roles", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Roles findUnique
   */
  export type RolesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where: RolesWhereUniqueInput
  }

  /**
   * Roles findUniqueOrThrow
   */
  export type RolesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where: RolesWhereUniqueInput
  }

  /**
   * Roles findFirst
   */
  export type RolesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RolesOrderByWithRelationInput | RolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * Roles findFirstOrThrow
   */
  export type RolesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RolesOrderByWithRelationInput | RolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * Roles findMany
   */
  export type RolesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RolesOrderByWithRelationInput | RolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * Roles create
   */
  export type RolesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * The data needed to create a Roles.
     */
    data?: XOR<RolesCreateInput, RolesUncheckedCreateInput>
  }

  /**
   * Roles createMany
   */
  export type RolesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RolesCreateManyInput | RolesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Roles createManyAndReturn
   */
  export type RolesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Roles.
     */
    data: RolesCreateManyInput | RolesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Roles update
   */
  export type RolesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * The data needed to update a Roles.
     */
    data: XOR<RolesUpdateInput, RolesUncheckedUpdateInput>
    /**
     * Choose, which Roles to update.
     */
    where: RolesWhereUniqueInput
  }

  /**
   * Roles updateMany
   */
  export type RolesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RolesUpdateManyMutationInput, RolesUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RolesWhereInput
  }

  /**
   * Roles upsert
   */
  export type RolesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * The filter to search for the Roles to update in case it exists.
     */
    where: RolesWhereUniqueInput
    /**
     * In case the Roles found by the `where` argument doesn't exist, create a new Roles with this data.
     */
    create: XOR<RolesCreateInput, RolesUncheckedCreateInput>
    /**
     * In case the Roles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RolesUpdateInput, RolesUncheckedUpdateInput>
  }

  /**
   * Roles delete
   */
  export type RolesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    /**
     * Filter which Roles to delete.
     */
    where: RolesWhereUniqueInput
  }

  /**
   * Roles deleteMany
   */
  export type RolesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RolesWhereInput
  }

  /**
   * Roles.createdByUser
   */
  export type Roles$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Roles.updatedByUser
   */
  export type Roles$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Roles.userRoles
   */
  export type Roles$userRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    where?: UserRoleWhereInput
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    cursor?: UserRoleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * Roles without action
   */
  export type RolesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
  }


  /**
   * Model Availability
   */

  export type AggregateAvailability = {
    _count: AvailabilityCountAggregateOutputType | null
    _avg: AvailabilityAvgAggregateOutputType | null
    _sum: AvailabilitySumAggregateOutputType | null
    _min: AvailabilityMinAggregateOutputType | null
    _max: AvailabilityMaxAggregateOutputType | null
  }

  export type AvailabilityAvgAggregateOutputType = {
    id: number | null
    listingId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type AvailabilitySumAggregateOutputType = {
    id: number | null
    listingId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type AvailabilityMinAggregateOutputType = {
    id: number | null
    listingId: number | null
    startDate: Date | null
    endDate: Date | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type AvailabilityMaxAggregateOutputType = {
    id: number | null
    listingId: number | null
    startDate: Date | null
    endDate: Date | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type AvailabilityCountAggregateOutputType = {
    id: number
    listingId: number
    startDate: number
    endDate: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type AvailabilityAvgAggregateInputType = {
    id?: true
    listingId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type AvailabilitySumAggregateInputType = {
    id?: true
    listingId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type AvailabilityMinAggregateInputType = {
    id?: true
    listingId?: true
    startDate?: true
    endDate?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type AvailabilityMaxAggregateInputType = {
    id?: true
    listingId?: true
    startDate?: true
    endDate?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type AvailabilityCountAggregateInputType = {
    id?: true
    listingId?: true
    startDate?: true
    endDate?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type AvailabilityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Availability to aggregate.
     */
    where?: AvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Availabilities to fetch.
     */
    orderBy?: AvailabilityOrderByWithRelationInput | AvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Availabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Availabilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Availabilities
    **/
    _count?: true | AvailabilityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AvailabilityAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AvailabilitySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AvailabilityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AvailabilityMaxAggregateInputType
  }

  export type GetAvailabilityAggregateType<T extends AvailabilityAggregateArgs> = {
        [P in keyof T & keyof AggregateAvailability]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAvailability[P]>
      : GetScalarType<T[P], AggregateAvailability[P]>
  }




  export type AvailabilityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AvailabilityWhereInput
    orderBy?: AvailabilityOrderByWithAggregationInput | AvailabilityOrderByWithAggregationInput[]
    by: AvailabilityScalarFieldEnum[] | AvailabilityScalarFieldEnum
    having?: AvailabilityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AvailabilityCountAggregateInputType | true
    _avg?: AvailabilityAvgAggregateInputType
    _sum?: AvailabilitySumAggregateInputType
    _min?: AvailabilityMinAggregateInputType
    _max?: AvailabilityMaxAggregateInputType
  }

  export type AvailabilityGroupByOutputType = {
    id: number
    listingId: number
    startDate: Date
    endDate: Date
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: AvailabilityCountAggregateOutputType | null
    _avg: AvailabilityAvgAggregateOutputType | null
    _sum: AvailabilitySumAggregateOutputType | null
    _min: AvailabilityMinAggregateOutputType | null
    _max: AvailabilityMaxAggregateOutputType | null
  }

  type GetAvailabilityGroupByPayload<T extends AvailabilityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AvailabilityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AvailabilityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AvailabilityGroupByOutputType[P]>
            : GetScalarType<T[P], AvailabilityGroupByOutputType[P]>
        }
      >
    >


  export type AvailabilitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    listingId?: boolean
    startDate?: boolean
    endDate?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    listing?: boolean | ListingsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["availability"]>

  export type AvailabilitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    listingId?: boolean
    startDate?: boolean
    endDate?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    listing?: boolean | ListingsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["availability"]>

  export type AvailabilitySelectScalar = {
    id?: boolean
    listingId?: boolean
    startDate?: boolean
    endDate?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type AvailabilityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    listing?: boolean | ListingsDefaultArgs<ExtArgs>
  }
  export type AvailabilityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    listing?: boolean | ListingsDefaultArgs<ExtArgs>
  }

  export type $AvailabilityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Availability"
    objects: {
      listing: Prisma.$ListingsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      listingId: number
      startDate: Date
      endDate: Date
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["availability"]>
    composites: {}
  }

  type AvailabilityGetPayload<S extends boolean | null | undefined | AvailabilityDefaultArgs> = $Result.GetResult<Prisma.$AvailabilityPayload, S>

  type AvailabilityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AvailabilityFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AvailabilityCountAggregateInputType | true
    }

  export interface AvailabilityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Availability'], meta: { name: 'Availability' } }
    /**
     * Find zero or one Availability that matches the filter.
     * @param {AvailabilityFindUniqueArgs} args - Arguments to find a Availability
     * @example
     * // Get one Availability
     * const availability = await prisma.availability.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AvailabilityFindUniqueArgs>(args: SelectSubset<T, AvailabilityFindUniqueArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Availability that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AvailabilityFindUniqueOrThrowArgs} args - Arguments to find a Availability
     * @example
     * // Get one Availability
     * const availability = await prisma.availability.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AvailabilityFindUniqueOrThrowArgs>(args: SelectSubset<T, AvailabilityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Availability that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityFindFirstArgs} args - Arguments to find a Availability
     * @example
     * // Get one Availability
     * const availability = await prisma.availability.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AvailabilityFindFirstArgs>(args?: SelectSubset<T, AvailabilityFindFirstArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Availability that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityFindFirstOrThrowArgs} args - Arguments to find a Availability
     * @example
     * // Get one Availability
     * const availability = await prisma.availability.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AvailabilityFindFirstOrThrowArgs>(args?: SelectSubset<T, AvailabilityFindFirstOrThrowArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Availabilities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Availabilities
     * const availabilities = await prisma.availability.findMany()
     * 
     * // Get first 10 Availabilities
     * const availabilities = await prisma.availability.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const availabilityWithIdOnly = await prisma.availability.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AvailabilityFindManyArgs>(args?: SelectSubset<T, AvailabilityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Availability.
     * @param {AvailabilityCreateArgs} args - Arguments to create a Availability.
     * @example
     * // Create one Availability
     * const Availability = await prisma.availability.create({
     *   data: {
     *     // ... data to create a Availability
     *   }
     * })
     * 
     */
    create<T extends AvailabilityCreateArgs>(args: SelectSubset<T, AvailabilityCreateArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Availabilities.
     * @param {AvailabilityCreateManyArgs} args - Arguments to create many Availabilities.
     * @example
     * // Create many Availabilities
     * const availability = await prisma.availability.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AvailabilityCreateManyArgs>(args?: SelectSubset<T, AvailabilityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Availabilities and returns the data saved in the database.
     * @param {AvailabilityCreateManyAndReturnArgs} args - Arguments to create many Availabilities.
     * @example
     * // Create many Availabilities
     * const availability = await prisma.availability.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Availabilities and only return the `id`
     * const availabilityWithIdOnly = await prisma.availability.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AvailabilityCreateManyAndReturnArgs>(args?: SelectSubset<T, AvailabilityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Availability.
     * @param {AvailabilityDeleteArgs} args - Arguments to delete one Availability.
     * @example
     * // Delete one Availability
     * const Availability = await prisma.availability.delete({
     *   where: {
     *     // ... filter to delete one Availability
     *   }
     * })
     * 
     */
    delete<T extends AvailabilityDeleteArgs>(args: SelectSubset<T, AvailabilityDeleteArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Availability.
     * @param {AvailabilityUpdateArgs} args - Arguments to update one Availability.
     * @example
     * // Update one Availability
     * const availability = await prisma.availability.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AvailabilityUpdateArgs>(args: SelectSubset<T, AvailabilityUpdateArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Availabilities.
     * @param {AvailabilityDeleteManyArgs} args - Arguments to filter Availabilities to delete.
     * @example
     * // Delete a few Availabilities
     * const { count } = await prisma.availability.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AvailabilityDeleteManyArgs>(args?: SelectSubset<T, AvailabilityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Availabilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Availabilities
     * const availability = await prisma.availability.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AvailabilityUpdateManyArgs>(args: SelectSubset<T, AvailabilityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Availability.
     * @param {AvailabilityUpsertArgs} args - Arguments to update or create a Availability.
     * @example
     * // Update or create a Availability
     * const availability = await prisma.availability.upsert({
     *   create: {
     *     // ... data to create a Availability
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Availability we want to update
     *   }
     * })
     */
    upsert<T extends AvailabilityUpsertArgs>(args: SelectSubset<T, AvailabilityUpsertArgs<ExtArgs>>): Prisma__AvailabilityClient<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Availabilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityCountArgs} args - Arguments to filter Availabilities to count.
     * @example
     * // Count the number of Availabilities
     * const count = await prisma.availability.count({
     *   where: {
     *     // ... the filter for the Availabilities we want to count
     *   }
     * })
    **/
    count<T extends AvailabilityCountArgs>(
      args?: Subset<T, AvailabilityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AvailabilityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Availability.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AvailabilityAggregateArgs>(args: Subset<T, AvailabilityAggregateArgs>): Prisma.PrismaPromise<GetAvailabilityAggregateType<T>>

    /**
     * Group by Availability.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvailabilityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AvailabilityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AvailabilityGroupByArgs['orderBy'] }
        : { orderBy?: AvailabilityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AvailabilityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAvailabilityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Availability model
   */
  readonly fields: AvailabilityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Availability.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AvailabilityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    listing<T extends ListingsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ListingsDefaultArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Availability model
   */ 
  interface AvailabilityFieldRefs {
    readonly id: FieldRef<"Availability", 'Int'>
    readonly listingId: FieldRef<"Availability", 'Int'>
    readonly startDate: FieldRef<"Availability", 'DateTime'>
    readonly endDate: FieldRef<"Availability", 'DateTime'>
    readonly createdAt: FieldRef<"Availability", 'DateTime'>
    readonly createdBy: FieldRef<"Availability", 'Int'>
    readonly updatedAt: FieldRef<"Availability", 'DateTime'>
    readonly updatedBy: FieldRef<"Availability", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Availability findUnique
   */
  export type AvailabilityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * Filter, which Availability to fetch.
     */
    where: AvailabilityWhereUniqueInput
  }

  /**
   * Availability findUniqueOrThrow
   */
  export type AvailabilityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * Filter, which Availability to fetch.
     */
    where: AvailabilityWhereUniqueInput
  }

  /**
   * Availability findFirst
   */
  export type AvailabilityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * Filter, which Availability to fetch.
     */
    where?: AvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Availabilities to fetch.
     */
    orderBy?: AvailabilityOrderByWithRelationInput | AvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Availabilities.
     */
    cursor?: AvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Availabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Availabilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Availabilities.
     */
    distinct?: AvailabilityScalarFieldEnum | AvailabilityScalarFieldEnum[]
  }

  /**
   * Availability findFirstOrThrow
   */
  export type AvailabilityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * Filter, which Availability to fetch.
     */
    where?: AvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Availabilities to fetch.
     */
    orderBy?: AvailabilityOrderByWithRelationInput | AvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Availabilities.
     */
    cursor?: AvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Availabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Availabilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Availabilities.
     */
    distinct?: AvailabilityScalarFieldEnum | AvailabilityScalarFieldEnum[]
  }

  /**
   * Availability findMany
   */
  export type AvailabilityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * Filter, which Availabilities to fetch.
     */
    where?: AvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Availabilities to fetch.
     */
    orderBy?: AvailabilityOrderByWithRelationInput | AvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Availabilities.
     */
    cursor?: AvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Availabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Availabilities.
     */
    skip?: number
    distinct?: AvailabilityScalarFieldEnum | AvailabilityScalarFieldEnum[]
  }

  /**
   * Availability create
   */
  export type AvailabilityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * The data needed to create a Availability.
     */
    data: XOR<AvailabilityCreateInput, AvailabilityUncheckedCreateInput>
  }

  /**
   * Availability createMany
   */
  export type AvailabilityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Availabilities.
     */
    data: AvailabilityCreateManyInput | AvailabilityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Availability createManyAndReturn
   */
  export type AvailabilityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Availabilities.
     */
    data: AvailabilityCreateManyInput | AvailabilityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Availability update
   */
  export type AvailabilityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * The data needed to update a Availability.
     */
    data: XOR<AvailabilityUpdateInput, AvailabilityUncheckedUpdateInput>
    /**
     * Choose, which Availability to update.
     */
    where: AvailabilityWhereUniqueInput
  }

  /**
   * Availability updateMany
   */
  export type AvailabilityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Availabilities.
     */
    data: XOR<AvailabilityUpdateManyMutationInput, AvailabilityUncheckedUpdateManyInput>
    /**
     * Filter which Availabilities to update
     */
    where?: AvailabilityWhereInput
  }

  /**
   * Availability upsert
   */
  export type AvailabilityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * The filter to search for the Availability to update in case it exists.
     */
    where: AvailabilityWhereUniqueInput
    /**
     * In case the Availability found by the `where` argument doesn't exist, create a new Availability with this data.
     */
    create: XOR<AvailabilityCreateInput, AvailabilityUncheckedCreateInput>
    /**
     * In case the Availability was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AvailabilityUpdateInput, AvailabilityUncheckedUpdateInput>
  }

  /**
   * Availability delete
   */
  export type AvailabilityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    /**
     * Filter which Availability to delete.
     */
    where: AvailabilityWhereUniqueInput
  }

  /**
   * Availability deleteMany
   */
  export type AvailabilityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Availabilities to delete
     */
    where?: AvailabilityWhereInput
  }

  /**
   * Availability without action
   */
  export type AvailabilityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
  }


  /**
   * Model Bookings
   */

  export type AggregateBookings = {
    _count: BookingsCountAggregateOutputType | null
    _avg: BookingsAvgAggregateOutputType | null
    _sum: BookingsSumAggregateOutputType | null
    _min: BookingsMinAggregateOutputType | null
    _max: BookingsMaxAggregateOutputType | null
  }

  export type BookingsAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    listingId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type BookingsSumAggregateOutputType = {
    id: number | null
    userId: number | null
    listingId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type BookingsMinAggregateOutputType = {
    id: number | null
    startDate: Date | null
    endDate: Date | null
    userId: number | null
    listingId: number | null
    status: $Enums.bookingstatus | null
    bookingDate: Date | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type BookingsMaxAggregateOutputType = {
    id: number | null
    startDate: Date | null
    endDate: Date | null
    userId: number | null
    listingId: number | null
    status: $Enums.bookingstatus | null
    bookingDate: Date | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type BookingsCountAggregateOutputType = {
    id: number
    startDate: number
    endDate: number
    userId: number
    listingId: number
    status: number
    bookingDate: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type BookingsAvgAggregateInputType = {
    id?: true
    userId?: true
    listingId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type BookingsSumAggregateInputType = {
    id?: true
    userId?: true
    listingId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type BookingsMinAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    userId?: true
    listingId?: true
    status?: true
    bookingDate?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type BookingsMaxAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    userId?: true
    listingId?: true
    status?: true
    bookingDate?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type BookingsCountAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    userId?: true
    listingId?: true
    status?: true
    bookingDate?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type BookingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bookings to aggregate.
     */
    where?: BookingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BookingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Bookings
    **/
    _count?: true | BookingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BookingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BookingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BookingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BookingsMaxAggregateInputType
  }

  export type GetBookingsAggregateType<T extends BookingsAggregateArgs> = {
        [P in keyof T & keyof AggregateBookings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBookings[P]>
      : GetScalarType<T[P], AggregateBookings[P]>
  }




  export type BookingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingsWhereInput
    orderBy?: BookingsOrderByWithAggregationInput | BookingsOrderByWithAggregationInput[]
    by: BookingsScalarFieldEnum[] | BookingsScalarFieldEnum
    having?: BookingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BookingsCountAggregateInputType | true
    _avg?: BookingsAvgAggregateInputType
    _sum?: BookingsSumAggregateInputType
    _min?: BookingsMinAggregateInputType
    _max?: BookingsMaxAggregateInputType
  }

  export type BookingsGroupByOutputType = {
    id: number
    startDate: Date | null
    endDate: Date | null
    userId: number | null
    listingId: number | null
    status: $Enums.bookingstatus | null
    bookingDate: Date | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: BookingsCountAggregateOutputType | null
    _avg: BookingsAvgAggregateOutputType | null
    _sum: BookingsSumAggregateOutputType | null
    _min: BookingsMinAggregateOutputType | null
    _max: BookingsMaxAggregateOutputType | null
  }

  type GetBookingsGroupByPayload<T extends BookingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BookingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BookingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BookingsGroupByOutputType[P]>
            : GetScalarType<T[P], BookingsGroupByOutputType[P]>
        }
      >
    >


  export type BookingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    userId?: boolean
    listingId?: boolean
    status?: boolean
    bookingDate?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Bookings$createdByUserArgs<ExtArgs>
    listing?: boolean | Bookings$listingArgs<ExtArgs>
    updatedByUser?: boolean | Bookings$updatedByUserArgs<ExtArgs>
    user?: boolean | Bookings$userArgs<ExtArgs>
  }, ExtArgs["result"]["bookings"]>

  export type BookingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    userId?: boolean
    listingId?: boolean
    status?: boolean
    bookingDate?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Bookings$createdByUserArgs<ExtArgs>
    listing?: boolean | Bookings$listingArgs<ExtArgs>
    updatedByUser?: boolean | Bookings$updatedByUserArgs<ExtArgs>
    user?: boolean | Bookings$userArgs<ExtArgs>
  }, ExtArgs["result"]["bookings"]>

  export type BookingsSelectScalar = {
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    userId?: boolean
    listingId?: boolean
    status?: boolean
    bookingDate?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type BookingsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Bookings$createdByUserArgs<ExtArgs>
    listing?: boolean | Bookings$listingArgs<ExtArgs>
    updatedByUser?: boolean | Bookings$updatedByUserArgs<ExtArgs>
    user?: boolean | Bookings$userArgs<ExtArgs>
  }
  export type BookingsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Bookings$createdByUserArgs<ExtArgs>
    listing?: boolean | Bookings$listingArgs<ExtArgs>
    updatedByUser?: boolean | Bookings$updatedByUserArgs<ExtArgs>
    user?: boolean | Bookings$userArgs<ExtArgs>
  }

  export type $BookingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bookings"
    objects: {
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      listing: Prisma.$ListingsPayload<ExtArgs> | null
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
      user: Prisma.$UsersPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      startDate: Date | null
      endDate: Date | null
      userId: number | null
      listingId: number | null
      status: $Enums.bookingstatus | null
      bookingDate: Date | null
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["bookings"]>
    composites: {}
  }

  type BookingsGetPayload<S extends boolean | null | undefined | BookingsDefaultArgs> = $Result.GetResult<Prisma.$BookingsPayload, S>

  type BookingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BookingsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BookingsCountAggregateInputType | true
    }

  export interface BookingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bookings'], meta: { name: 'Bookings' } }
    /**
     * Find zero or one Bookings that matches the filter.
     * @param {BookingsFindUniqueArgs} args - Arguments to find a Bookings
     * @example
     * // Get one Bookings
     * const bookings = await prisma.bookings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BookingsFindUniqueArgs>(args: SelectSubset<T, BookingsFindUniqueArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Bookings that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BookingsFindUniqueOrThrowArgs} args - Arguments to find a Bookings
     * @example
     * // Get one Bookings
     * const bookings = await prisma.bookings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BookingsFindUniqueOrThrowArgs>(args: SelectSubset<T, BookingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Bookings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsFindFirstArgs} args - Arguments to find a Bookings
     * @example
     * // Get one Bookings
     * const bookings = await prisma.bookings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BookingsFindFirstArgs>(args?: SelectSubset<T, BookingsFindFirstArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Bookings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsFindFirstOrThrowArgs} args - Arguments to find a Bookings
     * @example
     * // Get one Bookings
     * const bookings = await prisma.bookings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BookingsFindFirstOrThrowArgs>(args?: SelectSubset<T, BookingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Bookings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Bookings
     * const bookings = await prisma.bookings.findMany()
     * 
     * // Get first 10 Bookings
     * const bookings = await prisma.bookings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bookingsWithIdOnly = await prisma.bookings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BookingsFindManyArgs>(args?: SelectSubset<T, BookingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Bookings.
     * @param {BookingsCreateArgs} args - Arguments to create a Bookings.
     * @example
     * // Create one Bookings
     * const Bookings = await prisma.bookings.create({
     *   data: {
     *     // ... data to create a Bookings
     *   }
     * })
     * 
     */
    create<T extends BookingsCreateArgs>(args: SelectSubset<T, BookingsCreateArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Bookings.
     * @param {BookingsCreateManyArgs} args - Arguments to create many Bookings.
     * @example
     * // Create many Bookings
     * const bookings = await prisma.bookings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BookingsCreateManyArgs>(args?: SelectSubset<T, BookingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Bookings and returns the data saved in the database.
     * @param {BookingsCreateManyAndReturnArgs} args - Arguments to create many Bookings.
     * @example
     * // Create many Bookings
     * const bookings = await prisma.bookings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Bookings and only return the `id`
     * const bookingsWithIdOnly = await prisma.bookings.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BookingsCreateManyAndReturnArgs>(args?: SelectSubset<T, BookingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Bookings.
     * @param {BookingsDeleteArgs} args - Arguments to delete one Bookings.
     * @example
     * // Delete one Bookings
     * const Bookings = await prisma.bookings.delete({
     *   where: {
     *     // ... filter to delete one Bookings
     *   }
     * })
     * 
     */
    delete<T extends BookingsDeleteArgs>(args: SelectSubset<T, BookingsDeleteArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Bookings.
     * @param {BookingsUpdateArgs} args - Arguments to update one Bookings.
     * @example
     * // Update one Bookings
     * const bookings = await prisma.bookings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BookingsUpdateArgs>(args: SelectSubset<T, BookingsUpdateArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Bookings.
     * @param {BookingsDeleteManyArgs} args - Arguments to filter Bookings to delete.
     * @example
     * // Delete a few Bookings
     * const { count } = await prisma.bookings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BookingsDeleteManyArgs>(args?: SelectSubset<T, BookingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Bookings
     * const bookings = await prisma.bookings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BookingsUpdateManyArgs>(args: SelectSubset<T, BookingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Bookings.
     * @param {BookingsUpsertArgs} args - Arguments to update or create a Bookings.
     * @example
     * // Update or create a Bookings
     * const bookings = await prisma.bookings.upsert({
     *   create: {
     *     // ... data to create a Bookings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bookings we want to update
     *   }
     * })
     */
    upsert<T extends BookingsUpsertArgs>(args: SelectSubset<T, BookingsUpsertArgs<ExtArgs>>): Prisma__BookingsClient<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Bookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsCountArgs} args - Arguments to filter Bookings to count.
     * @example
     * // Count the number of Bookings
     * const count = await prisma.bookings.count({
     *   where: {
     *     // ... the filter for the Bookings we want to count
     *   }
     * })
    **/
    count<T extends BookingsCountArgs>(
      args?: Subset<T, BookingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BookingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BookingsAggregateArgs>(args: Subset<T, BookingsAggregateArgs>): Prisma.PrismaPromise<GetBookingsAggregateType<T>>

    /**
     * Group by Bookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BookingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BookingsGroupByArgs['orderBy'] }
        : { orderBy?: BookingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BookingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bookings model
   */
  readonly fields: BookingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bookings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BookingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdByUser<T extends Bookings$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, Bookings$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    listing<T extends Bookings$listingArgs<ExtArgs> = {}>(args?: Subset<T, Bookings$listingArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    updatedByUser<T extends Bookings$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, Bookings$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    user<T extends Bookings$userArgs<ExtArgs> = {}>(args?: Subset<T, Bookings$userArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Bookings model
   */ 
  interface BookingsFieldRefs {
    readonly id: FieldRef<"Bookings", 'Int'>
    readonly startDate: FieldRef<"Bookings", 'DateTime'>
    readonly endDate: FieldRef<"Bookings", 'DateTime'>
    readonly userId: FieldRef<"Bookings", 'Int'>
    readonly listingId: FieldRef<"Bookings", 'Int'>
    readonly status: FieldRef<"Bookings", 'bookingstatus'>
    readonly bookingDate: FieldRef<"Bookings", 'DateTime'>
    readonly createdAt: FieldRef<"Bookings", 'DateTime'>
    readonly createdBy: FieldRef<"Bookings", 'Int'>
    readonly updatedAt: FieldRef<"Bookings", 'DateTime'>
    readonly updatedBy: FieldRef<"Bookings", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Bookings findUnique
   */
  export type BookingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * Filter, which Bookings to fetch.
     */
    where: BookingsWhereUniqueInput
  }

  /**
   * Bookings findUniqueOrThrow
   */
  export type BookingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * Filter, which Bookings to fetch.
     */
    where: BookingsWhereUniqueInput
  }

  /**
   * Bookings findFirst
   */
  export type BookingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * Filter, which Bookings to fetch.
     */
    where?: BookingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bookings.
     */
    cursor?: BookingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bookings.
     */
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Bookings findFirstOrThrow
   */
  export type BookingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * Filter, which Bookings to fetch.
     */
    where?: BookingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bookings.
     */
    cursor?: BookingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bookings.
     */
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Bookings findMany
   */
  export type BookingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * Filter, which Bookings to fetch.
     */
    where?: BookingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Bookings.
     */
    cursor?: BookingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Bookings create
   */
  export type BookingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * The data needed to create a Bookings.
     */
    data?: XOR<BookingsCreateInput, BookingsUncheckedCreateInput>
  }

  /**
   * Bookings createMany
   */
  export type BookingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Bookings.
     */
    data: BookingsCreateManyInput | BookingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bookings createManyAndReturn
   */
  export type BookingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Bookings.
     */
    data: BookingsCreateManyInput | BookingsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Bookings update
   */
  export type BookingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * The data needed to update a Bookings.
     */
    data: XOR<BookingsUpdateInput, BookingsUncheckedUpdateInput>
    /**
     * Choose, which Bookings to update.
     */
    where: BookingsWhereUniqueInput
  }

  /**
   * Bookings updateMany
   */
  export type BookingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Bookings.
     */
    data: XOR<BookingsUpdateManyMutationInput, BookingsUncheckedUpdateManyInput>
    /**
     * Filter which Bookings to update
     */
    where?: BookingsWhereInput
  }

  /**
   * Bookings upsert
   */
  export type BookingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * The filter to search for the Bookings to update in case it exists.
     */
    where: BookingsWhereUniqueInput
    /**
     * In case the Bookings found by the `where` argument doesn't exist, create a new Bookings with this data.
     */
    create: XOR<BookingsCreateInput, BookingsUncheckedCreateInput>
    /**
     * In case the Bookings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BookingsUpdateInput, BookingsUncheckedUpdateInput>
  }

  /**
   * Bookings delete
   */
  export type BookingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    /**
     * Filter which Bookings to delete.
     */
    where: BookingsWhereUniqueInput
  }

  /**
   * Bookings deleteMany
   */
  export type BookingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bookings to delete
     */
    where?: BookingsWhereInput
  }

  /**
   * Bookings.createdByUser
   */
  export type Bookings$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Bookings.listing
   */
  export type Bookings$listingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    where?: ListingsWhereInput
  }

  /**
   * Bookings.updatedByUser
   */
  export type Bookings$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Bookings.user
   */
  export type Bookings$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Bookings without action
   */
  export type BookingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
  }


  /**
   * Model ListingImages
   */

  export type AggregateListingImages = {
    _count: ListingImagesCountAggregateOutputType | null
    _avg: ListingImagesAvgAggregateOutputType | null
    _sum: ListingImagesSumAggregateOutputType | null
    _min: ListingImagesMinAggregateOutputType | null
    _max: ListingImagesMaxAggregateOutputType | null
  }

  export type ListingImagesAvgAggregateOutputType = {
    id: number | null
    listingId: number | null
    order: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type ListingImagesSumAggregateOutputType = {
    id: number | null
    listingId: number | null
    order: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type ListingImagesMinAggregateOutputType = {
    id: number | null
    listingId: number | null
    url: string | null
    description: string | null
    order: number | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type ListingImagesMaxAggregateOutputType = {
    id: number | null
    listingId: number | null
    url: string | null
    description: string | null
    order: number | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type ListingImagesCountAggregateOutputType = {
    id: number
    listingId: number
    url: number
    description: number
    order: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type ListingImagesAvgAggregateInputType = {
    id?: true
    listingId?: true
    order?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ListingImagesSumAggregateInputType = {
    id?: true
    listingId?: true
    order?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ListingImagesMinAggregateInputType = {
    id?: true
    listingId?: true
    url?: true
    description?: true
    order?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type ListingImagesMaxAggregateInputType = {
    id?: true
    listingId?: true
    url?: true
    description?: true
    order?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type ListingImagesCountAggregateInputType = {
    id?: true
    listingId?: true
    url?: true
    description?: true
    order?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type ListingImagesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ListingImages to aggregate.
     */
    where?: ListingImagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ListingImages to fetch.
     */
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ListingImagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ListingImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ListingImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ListingImages
    **/
    _count?: true | ListingImagesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ListingImagesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ListingImagesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ListingImagesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ListingImagesMaxAggregateInputType
  }

  export type GetListingImagesAggregateType<T extends ListingImagesAggregateArgs> = {
        [P in keyof T & keyof AggregateListingImages]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateListingImages[P]>
      : GetScalarType<T[P], AggregateListingImages[P]>
  }




  export type ListingImagesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingImagesWhereInput
    orderBy?: ListingImagesOrderByWithAggregationInput | ListingImagesOrderByWithAggregationInput[]
    by: ListingImagesScalarFieldEnum[] | ListingImagesScalarFieldEnum
    having?: ListingImagesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ListingImagesCountAggregateInputType | true
    _avg?: ListingImagesAvgAggregateInputType
    _sum?: ListingImagesSumAggregateInputType
    _min?: ListingImagesMinAggregateInputType
    _max?: ListingImagesMaxAggregateInputType
  }

  export type ListingImagesGroupByOutputType = {
    id: number
    listingId: number | null
    url: string | null
    description: string | null
    order: number | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: ListingImagesCountAggregateOutputType | null
    _avg: ListingImagesAvgAggregateOutputType | null
    _sum: ListingImagesSumAggregateOutputType | null
    _min: ListingImagesMinAggregateOutputType | null
    _max: ListingImagesMaxAggregateOutputType | null
  }

  type GetListingImagesGroupByPayload<T extends ListingImagesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ListingImagesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ListingImagesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ListingImagesGroupByOutputType[P]>
            : GetScalarType<T[P], ListingImagesGroupByOutputType[P]>
        }
      >
    >


  export type ListingImagesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    listingId?: boolean
    url?: boolean
    description?: boolean
    order?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | ListingImages$createdByUserArgs<ExtArgs>
    listing?: boolean | ListingImages$listingArgs<ExtArgs>
    updatedByUser?: boolean | ListingImages$updatedByUserArgs<ExtArgs>
  }, ExtArgs["result"]["listingImages"]>

  export type ListingImagesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    listingId?: boolean
    url?: boolean
    description?: boolean
    order?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | ListingImages$createdByUserArgs<ExtArgs>
    listing?: boolean | ListingImages$listingArgs<ExtArgs>
    updatedByUser?: boolean | ListingImages$updatedByUserArgs<ExtArgs>
  }, ExtArgs["result"]["listingImages"]>

  export type ListingImagesSelectScalar = {
    id?: boolean
    listingId?: boolean
    url?: boolean
    description?: boolean
    order?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type ListingImagesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | ListingImages$createdByUserArgs<ExtArgs>
    listing?: boolean | ListingImages$listingArgs<ExtArgs>
    updatedByUser?: boolean | ListingImages$updatedByUserArgs<ExtArgs>
  }
  export type ListingImagesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | ListingImages$createdByUserArgs<ExtArgs>
    listing?: boolean | ListingImages$listingArgs<ExtArgs>
    updatedByUser?: boolean | ListingImages$updatedByUserArgs<ExtArgs>
  }

  export type $ListingImagesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ListingImages"
    objects: {
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      listing: Prisma.$ListingsPayload<ExtArgs> | null
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      listingId: number | null
      url: string | null
      description: string | null
      order: number | null
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["listingImages"]>
    composites: {}
  }

  type ListingImagesGetPayload<S extends boolean | null | undefined | ListingImagesDefaultArgs> = $Result.GetResult<Prisma.$ListingImagesPayload, S>

  type ListingImagesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ListingImagesFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ListingImagesCountAggregateInputType | true
    }

  export interface ListingImagesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ListingImages'], meta: { name: 'ListingImages' } }
    /**
     * Find zero or one ListingImages that matches the filter.
     * @param {ListingImagesFindUniqueArgs} args - Arguments to find a ListingImages
     * @example
     * // Get one ListingImages
     * const listingImages = await prisma.listingImages.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ListingImagesFindUniqueArgs>(args: SelectSubset<T, ListingImagesFindUniqueArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ListingImages that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ListingImagesFindUniqueOrThrowArgs} args - Arguments to find a ListingImages
     * @example
     * // Get one ListingImages
     * const listingImages = await prisma.listingImages.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ListingImagesFindUniqueOrThrowArgs>(args: SelectSubset<T, ListingImagesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ListingImages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesFindFirstArgs} args - Arguments to find a ListingImages
     * @example
     * // Get one ListingImages
     * const listingImages = await prisma.listingImages.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ListingImagesFindFirstArgs>(args?: SelectSubset<T, ListingImagesFindFirstArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ListingImages that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesFindFirstOrThrowArgs} args - Arguments to find a ListingImages
     * @example
     * // Get one ListingImages
     * const listingImages = await prisma.listingImages.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ListingImagesFindFirstOrThrowArgs>(args?: SelectSubset<T, ListingImagesFindFirstOrThrowArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ListingImages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ListingImages
     * const listingImages = await prisma.listingImages.findMany()
     * 
     * // Get first 10 ListingImages
     * const listingImages = await prisma.listingImages.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const listingImagesWithIdOnly = await prisma.listingImages.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ListingImagesFindManyArgs>(args?: SelectSubset<T, ListingImagesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ListingImages.
     * @param {ListingImagesCreateArgs} args - Arguments to create a ListingImages.
     * @example
     * // Create one ListingImages
     * const ListingImages = await prisma.listingImages.create({
     *   data: {
     *     // ... data to create a ListingImages
     *   }
     * })
     * 
     */
    create<T extends ListingImagesCreateArgs>(args: SelectSubset<T, ListingImagesCreateArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ListingImages.
     * @param {ListingImagesCreateManyArgs} args - Arguments to create many ListingImages.
     * @example
     * // Create many ListingImages
     * const listingImages = await prisma.listingImages.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ListingImagesCreateManyArgs>(args?: SelectSubset<T, ListingImagesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ListingImages and returns the data saved in the database.
     * @param {ListingImagesCreateManyAndReturnArgs} args - Arguments to create many ListingImages.
     * @example
     * // Create many ListingImages
     * const listingImages = await prisma.listingImages.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ListingImages and only return the `id`
     * const listingImagesWithIdOnly = await prisma.listingImages.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ListingImagesCreateManyAndReturnArgs>(args?: SelectSubset<T, ListingImagesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ListingImages.
     * @param {ListingImagesDeleteArgs} args - Arguments to delete one ListingImages.
     * @example
     * // Delete one ListingImages
     * const ListingImages = await prisma.listingImages.delete({
     *   where: {
     *     // ... filter to delete one ListingImages
     *   }
     * })
     * 
     */
    delete<T extends ListingImagesDeleteArgs>(args: SelectSubset<T, ListingImagesDeleteArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ListingImages.
     * @param {ListingImagesUpdateArgs} args - Arguments to update one ListingImages.
     * @example
     * // Update one ListingImages
     * const listingImages = await prisma.listingImages.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ListingImagesUpdateArgs>(args: SelectSubset<T, ListingImagesUpdateArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ListingImages.
     * @param {ListingImagesDeleteManyArgs} args - Arguments to filter ListingImages to delete.
     * @example
     * // Delete a few ListingImages
     * const { count } = await prisma.listingImages.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ListingImagesDeleteManyArgs>(args?: SelectSubset<T, ListingImagesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ListingImages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ListingImages
     * const listingImages = await prisma.listingImages.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ListingImagesUpdateManyArgs>(args: SelectSubset<T, ListingImagesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ListingImages.
     * @param {ListingImagesUpsertArgs} args - Arguments to update or create a ListingImages.
     * @example
     * // Update or create a ListingImages
     * const listingImages = await prisma.listingImages.upsert({
     *   create: {
     *     // ... data to create a ListingImages
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ListingImages we want to update
     *   }
     * })
     */
    upsert<T extends ListingImagesUpsertArgs>(args: SelectSubset<T, ListingImagesUpsertArgs<ExtArgs>>): Prisma__ListingImagesClient<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ListingImages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesCountArgs} args - Arguments to filter ListingImages to count.
     * @example
     * // Count the number of ListingImages
     * const count = await prisma.listingImages.count({
     *   where: {
     *     // ... the filter for the ListingImages we want to count
     *   }
     * })
    **/
    count<T extends ListingImagesCountArgs>(
      args?: Subset<T, ListingImagesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ListingImagesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ListingImages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ListingImagesAggregateArgs>(args: Subset<T, ListingImagesAggregateArgs>): Prisma.PrismaPromise<GetListingImagesAggregateType<T>>

    /**
     * Group by ListingImages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingImagesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ListingImagesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ListingImagesGroupByArgs['orderBy'] }
        : { orderBy?: ListingImagesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ListingImagesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetListingImagesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ListingImages model
   */
  readonly fields: ListingImagesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ListingImages.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ListingImagesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdByUser<T extends ListingImages$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, ListingImages$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    listing<T extends ListingImages$listingArgs<ExtArgs> = {}>(args?: Subset<T, ListingImages$listingArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    updatedByUser<T extends ListingImages$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, ListingImages$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ListingImages model
   */ 
  interface ListingImagesFieldRefs {
    readonly id: FieldRef<"ListingImages", 'Int'>
    readonly listingId: FieldRef<"ListingImages", 'Int'>
    readonly url: FieldRef<"ListingImages", 'String'>
    readonly description: FieldRef<"ListingImages", 'String'>
    readonly order: FieldRef<"ListingImages", 'Int'>
    readonly createdAt: FieldRef<"ListingImages", 'DateTime'>
    readonly createdBy: FieldRef<"ListingImages", 'Int'>
    readonly updatedAt: FieldRef<"ListingImages", 'DateTime'>
    readonly updatedBy: FieldRef<"ListingImages", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ListingImages findUnique
   */
  export type ListingImagesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * Filter, which ListingImages to fetch.
     */
    where: ListingImagesWhereUniqueInput
  }

  /**
   * ListingImages findUniqueOrThrow
   */
  export type ListingImagesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * Filter, which ListingImages to fetch.
     */
    where: ListingImagesWhereUniqueInput
  }

  /**
   * ListingImages findFirst
   */
  export type ListingImagesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * Filter, which ListingImages to fetch.
     */
    where?: ListingImagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ListingImages to fetch.
     */
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ListingImages.
     */
    cursor?: ListingImagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ListingImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ListingImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ListingImages.
     */
    distinct?: ListingImagesScalarFieldEnum | ListingImagesScalarFieldEnum[]
  }

  /**
   * ListingImages findFirstOrThrow
   */
  export type ListingImagesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * Filter, which ListingImages to fetch.
     */
    where?: ListingImagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ListingImages to fetch.
     */
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ListingImages.
     */
    cursor?: ListingImagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ListingImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ListingImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ListingImages.
     */
    distinct?: ListingImagesScalarFieldEnum | ListingImagesScalarFieldEnum[]
  }

  /**
   * ListingImages findMany
   */
  export type ListingImagesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * Filter, which ListingImages to fetch.
     */
    where?: ListingImagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ListingImages to fetch.
     */
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ListingImages.
     */
    cursor?: ListingImagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ListingImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ListingImages.
     */
    skip?: number
    distinct?: ListingImagesScalarFieldEnum | ListingImagesScalarFieldEnum[]
  }

  /**
   * ListingImages create
   */
  export type ListingImagesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * The data needed to create a ListingImages.
     */
    data?: XOR<ListingImagesCreateInput, ListingImagesUncheckedCreateInput>
  }

  /**
   * ListingImages createMany
   */
  export type ListingImagesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ListingImages.
     */
    data: ListingImagesCreateManyInput | ListingImagesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ListingImages createManyAndReturn
   */
  export type ListingImagesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ListingImages.
     */
    data: ListingImagesCreateManyInput | ListingImagesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ListingImages update
   */
  export type ListingImagesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * The data needed to update a ListingImages.
     */
    data: XOR<ListingImagesUpdateInput, ListingImagesUncheckedUpdateInput>
    /**
     * Choose, which ListingImages to update.
     */
    where: ListingImagesWhereUniqueInput
  }

  /**
   * ListingImages updateMany
   */
  export type ListingImagesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ListingImages.
     */
    data: XOR<ListingImagesUpdateManyMutationInput, ListingImagesUncheckedUpdateManyInput>
    /**
     * Filter which ListingImages to update
     */
    where?: ListingImagesWhereInput
  }

  /**
   * ListingImages upsert
   */
  export type ListingImagesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * The filter to search for the ListingImages to update in case it exists.
     */
    where: ListingImagesWhereUniqueInput
    /**
     * In case the ListingImages found by the `where` argument doesn't exist, create a new ListingImages with this data.
     */
    create: XOR<ListingImagesCreateInput, ListingImagesUncheckedCreateInput>
    /**
     * In case the ListingImages was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ListingImagesUpdateInput, ListingImagesUncheckedUpdateInput>
  }

  /**
   * ListingImages delete
   */
  export type ListingImagesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    /**
     * Filter which ListingImages to delete.
     */
    where: ListingImagesWhereUniqueInput
  }

  /**
   * ListingImages deleteMany
   */
  export type ListingImagesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ListingImages to delete
     */
    where?: ListingImagesWhereInput
  }

  /**
   * ListingImages.createdByUser
   */
  export type ListingImages$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * ListingImages.listing
   */
  export type ListingImages$listingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    where?: ListingsWhereInput
  }

  /**
   * ListingImages.updatedByUser
   */
  export type ListingImages$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * ListingImages without action
   */
  export type ListingImagesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
  }


  /**
   * Model Listings
   */

  export type AggregateListings = {
    _count: ListingsCountAggregateOutputType | null
    _avg: ListingsAvgAggregateOutputType | null
    _sum: ListingsSumAggregateOutputType | null
    _min: ListingsMinAggregateOutputType | null
    _max: ListingsMaxAggregateOutputType | null
  }

  export type ListingsAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    price: Decimal | null
    createdBy: number | null
    updatedBy: number | null
    area: Decimal | null
    capacity: number | null
  }

  export type ListingsSumAggregateOutputType = {
    id: number | null
    userId: number | null
    price: Decimal | null
    createdBy: number | null
    updatedBy: number | null
    area: Decimal | null
    capacity: number | null
  }

  export type ListingsMinAggregateOutputType = {
    id: number | null
    userId: number | null
    title: string | null
    description: string | null
    price: Decimal | null
    status: $Enums.listingstatus | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    address: string | null
    city: string | null
    country: string | null
    propertytype: $Enums.propertytype | null
    area: Decimal | null
    capacity: number | null
  }

  export type ListingsMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    title: string | null
    description: string | null
    price: Decimal | null
    status: $Enums.listingstatus | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    address: string | null
    city: string | null
    country: string | null
    propertytype: $Enums.propertytype | null
    area: Decimal | null
    capacity: number | null
  }

  export type ListingsCountAggregateOutputType = {
    id: number
    userId: number
    title: number
    description: number
    price: number
    status: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    address: number
    city: number
    country: number
    propertytype: number
    area: number
    capacity: number
    _all: number
  }


  export type ListingsAvgAggregateInputType = {
    id?: true
    userId?: true
    price?: true
    createdBy?: true
    updatedBy?: true
    area?: true
    capacity?: true
  }

  export type ListingsSumAggregateInputType = {
    id?: true
    userId?: true
    price?: true
    createdBy?: true
    updatedBy?: true
    area?: true
    capacity?: true
  }

  export type ListingsMinAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    description?: true
    price?: true
    status?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    address?: true
    city?: true
    country?: true
    propertytype?: true
    area?: true
    capacity?: true
  }

  export type ListingsMaxAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    description?: true
    price?: true
    status?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    address?: true
    city?: true
    country?: true
    propertytype?: true
    area?: true
    capacity?: true
  }

  export type ListingsCountAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    description?: true
    price?: true
    status?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    address?: true
    city?: true
    country?: true
    propertytype?: true
    area?: true
    capacity?: true
    _all?: true
  }

  export type ListingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Listings to aggregate.
     */
    where?: ListingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingsOrderByWithRelationInput | ListingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ListingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Listings
    **/
    _count?: true | ListingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ListingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ListingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ListingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ListingsMaxAggregateInputType
  }

  export type GetListingsAggregateType<T extends ListingsAggregateArgs> = {
        [P in keyof T & keyof AggregateListings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateListings[P]>
      : GetScalarType<T[P], AggregateListings[P]>
  }




  export type ListingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingsWhereInput
    orderBy?: ListingsOrderByWithAggregationInput | ListingsOrderByWithAggregationInput[]
    by: ListingsScalarFieldEnum[] | ListingsScalarFieldEnum
    having?: ListingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ListingsCountAggregateInputType | true
    _avg?: ListingsAvgAggregateInputType
    _sum?: ListingsSumAggregateInputType
    _min?: ListingsMinAggregateInputType
    _max?: ListingsMaxAggregateInputType
  }

  export type ListingsGroupByOutputType = {
    id: number
    userId: number
    title: string
    description: string | null
    price: Decimal
    status: $Enums.listingstatus | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    address: string | null
    city: string | null
    country: string | null
    propertytype: $Enums.propertytype | null
    area: Decimal | null
    capacity: number | null
    _count: ListingsCountAggregateOutputType | null
    _avg: ListingsAvgAggregateOutputType | null
    _sum: ListingsSumAggregateOutputType | null
    _min: ListingsMinAggregateOutputType | null
    _max: ListingsMaxAggregateOutputType | null
  }

  type GetListingsGroupByPayload<T extends ListingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ListingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ListingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ListingsGroupByOutputType[P]>
            : GetScalarType<T[P], ListingsGroupByOutputType[P]>
        }
      >
    >


  export type ListingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    description?: boolean
    price?: boolean
    status?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    address?: boolean
    city?: boolean
    country?: boolean
    propertytype?: boolean
    area?: boolean
    capacity?: boolean
    availabilities?: boolean | Listings$availabilitiesArgs<ExtArgs>
    bookings?: boolean | Listings$bookingsArgs<ExtArgs>
    images?: boolean | Listings$imagesArgs<ExtArgs>
    createdByUser?: boolean | Listings$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Listings$updatedByUserArgs<ExtArgs>
    reviews?: boolean | Listings$reviewsArgs<ExtArgs>
    _count?: boolean | ListingsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["listings"]>

  export type ListingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    description?: boolean
    price?: boolean
    status?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    address?: boolean
    city?: boolean
    country?: boolean
    propertytype?: boolean
    area?: boolean
    capacity?: boolean
    createdByUser?: boolean | Listings$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Listings$updatedByUserArgs<ExtArgs>
  }, ExtArgs["result"]["listings"]>

  export type ListingsSelectScalar = {
    id?: boolean
    userId?: boolean
    title?: boolean
    description?: boolean
    price?: boolean
    status?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    address?: boolean
    city?: boolean
    country?: boolean
    propertytype?: boolean
    area?: boolean
    capacity?: boolean
  }

  export type ListingsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    availabilities?: boolean | Listings$availabilitiesArgs<ExtArgs>
    bookings?: boolean | Listings$bookingsArgs<ExtArgs>
    images?: boolean | Listings$imagesArgs<ExtArgs>
    createdByUser?: boolean | Listings$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Listings$updatedByUserArgs<ExtArgs>
    reviews?: boolean | Listings$reviewsArgs<ExtArgs>
    _count?: boolean | ListingsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ListingsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Listings$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Listings$updatedByUserArgs<ExtArgs>
  }

  export type $ListingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Listings"
    objects: {
      availabilities: Prisma.$AvailabilityPayload<ExtArgs>[]
      bookings: Prisma.$BookingsPayload<ExtArgs>[]
      images: Prisma.$ListingImagesPayload<ExtArgs>[]
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
      reviews: Prisma.$ReviewsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      title: string
      description: string | null
      price: Prisma.Decimal
      status: $Enums.listingstatus | null
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
      address: string | null
      city: string | null
      country: string | null
      propertytype: $Enums.propertytype | null
      area: Prisma.Decimal | null
      capacity: number | null
    }, ExtArgs["result"]["listings"]>
    composites: {}
  }

  type ListingsGetPayload<S extends boolean | null | undefined | ListingsDefaultArgs> = $Result.GetResult<Prisma.$ListingsPayload, S>

  type ListingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ListingsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ListingsCountAggregateInputType | true
    }

  export interface ListingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Listings'], meta: { name: 'Listings' } }
    /**
     * Find zero or one Listings that matches the filter.
     * @param {ListingsFindUniqueArgs} args - Arguments to find a Listings
     * @example
     * // Get one Listings
     * const listings = await prisma.listings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ListingsFindUniqueArgs>(args: SelectSubset<T, ListingsFindUniqueArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Listings that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ListingsFindUniqueOrThrowArgs} args - Arguments to find a Listings
     * @example
     * // Get one Listings
     * const listings = await prisma.listings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ListingsFindUniqueOrThrowArgs>(args: SelectSubset<T, ListingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Listings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsFindFirstArgs} args - Arguments to find a Listings
     * @example
     * // Get one Listings
     * const listings = await prisma.listings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ListingsFindFirstArgs>(args?: SelectSubset<T, ListingsFindFirstArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Listings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsFindFirstOrThrowArgs} args - Arguments to find a Listings
     * @example
     * // Get one Listings
     * const listings = await prisma.listings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ListingsFindFirstOrThrowArgs>(args?: SelectSubset<T, ListingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Listings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Listings
     * const listings = await prisma.listings.findMany()
     * 
     * // Get first 10 Listings
     * const listings = await prisma.listings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const listingsWithIdOnly = await prisma.listings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ListingsFindManyArgs>(args?: SelectSubset<T, ListingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Listings.
     * @param {ListingsCreateArgs} args - Arguments to create a Listings.
     * @example
     * // Create one Listings
     * const Listings = await prisma.listings.create({
     *   data: {
     *     // ... data to create a Listings
     *   }
     * })
     * 
     */
    create<T extends ListingsCreateArgs>(args: SelectSubset<T, ListingsCreateArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Listings.
     * @param {ListingsCreateManyArgs} args - Arguments to create many Listings.
     * @example
     * // Create many Listings
     * const listings = await prisma.listings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ListingsCreateManyArgs>(args?: SelectSubset<T, ListingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Listings and returns the data saved in the database.
     * @param {ListingsCreateManyAndReturnArgs} args - Arguments to create many Listings.
     * @example
     * // Create many Listings
     * const listings = await prisma.listings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Listings and only return the `id`
     * const listingsWithIdOnly = await prisma.listings.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ListingsCreateManyAndReturnArgs>(args?: SelectSubset<T, ListingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Listings.
     * @param {ListingsDeleteArgs} args - Arguments to delete one Listings.
     * @example
     * // Delete one Listings
     * const Listings = await prisma.listings.delete({
     *   where: {
     *     // ... filter to delete one Listings
     *   }
     * })
     * 
     */
    delete<T extends ListingsDeleteArgs>(args: SelectSubset<T, ListingsDeleteArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Listings.
     * @param {ListingsUpdateArgs} args - Arguments to update one Listings.
     * @example
     * // Update one Listings
     * const listings = await prisma.listings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ListingsUpdateArgs>(args: SelectSubset<T, ListingsUpdateArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Listings.
     * @param {ListingsDeleteManyArgs} args - Arguments to filter Listings to delete.
     * @example
     * // Delete a few Listings
     * const { count } = await prisma.listings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ListingsDeleteManyArgs>(args?: SelectSubset<T, ListingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Listings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Listings
     * const listings = await prisma.listings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ListingsUpdateManyArgs>(args: SelectSubset<T, ListingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Listings.
     * @param {ListingsUpsertArgs} args - Arguments to update or create a Listings.
     * @example
     * // Update or create a Listings
     * const listings = await prisma.listings.upsert({
     *   create: {
     *     // ... data to create a Listings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Listings we want to update
     *   }
     * })
     */
    upsert<T extends ListingsUpsertArgs>(args: SelectSubset<T, ListingsUpsertArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Listings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsCountArgs} args - Arguments to filter Listings to count.
     * @example
     * // Count the number of Listings
     * const count = await prisma.listings.count({
     *   where: {
     *     // ... the filter for the Listings we want to count
     *   }
     * })
    **/
    count<T extends ListingsCountArgs>(
      args?: Subset<T, ListingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ListingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Listings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ListingsAggregateArgs>(args: Subset<T, ListingsAggregateArgs>): Prisma.PrismaPromise<GetListingsAggregateType<T>>

    /**
     * Group by Listings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ListingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ListingsGroupByArgs['orderBy'] }
        : { orderBy?: ListingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ListingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetListingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Listings model
   */
  readonly fields: ListingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Listings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ListingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    availabilities<T extends Listings$availabilitiesArgs<ExtArgs> = {}>(args?: Subset<T, Listings$availabilitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvailabilityPayload<ExtArgs>, T, "findMany"> | Null>
    bookings<T extends Listings$bookingsArgs<ExtArgs> = {}>(args?: Subset<T, Listings$bookingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findMany"> | Null>
    images<T extends Listings$imagesArgs<ExtArgs> = {}>(args?: Subset<T, Listings$imagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findMany"> | Null>
    createdByUser<T extends Listings$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, Listings$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    updatedByUser<T extends Listings$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, Listings$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    reviews<T extends Listings$reviewsArgs<ExtArgs> = {}>(args?: Subset<T, Listings$reviewsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Listings model
   */ 
  interface ListingsFieldRefs {
    readonly id: FieldRef<"Listings", 'Int'>
    readonly userId: FieldRef<"Listings", 'Int'>
    readonly title: FieldRef<"Listings", 'String'>
    readonly description: FieldRef<"Listings", 'String'>
    readonly price: FieldRef<"Listings", 'Decimal'>
    readonly status: FieldRef<"Listings", 'listingstatus'>
    readonly createdAt: FieldRef<"Listings", 'DateTime'>
    readonly createdBy: FieldRef<"Listings", 'Int'>
    readonly updatedAt: FieldRef<"Listings", 'DateTime'>
    readonly updatedBy: FieldRef<"Listings", 'Int'>
    readonly address: FieldRef<"Listings", 'String'>
    readonly city: FieldRef<"Listings", 'String'>
    readonly country: FieldRef<"Listings", 'String'>
    readonly propertytype: FieldRef<"Listings", 'propertytype'>
    readonly area: FieldRef<"Listings", 'Decimal'>
    readonly capacity: FieldRef<"Listings", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Listings findUnique
   */
  export type ListingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * Filter, which Listings to fetch.
     */
    where: ListingsWhereUniqueInput
  }

  /**
   * Listings findUniqueOrThrow
   */
  export type ListingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * Filter, which Listings to fetch.
     */
    where: ListingsWhereUniqueInput
  }

  /**
   * Listings findFirst
   */
  export type ListingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * Filter, which Listings to fetch.
     */
    where?: ListingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingsOrderByWithRelationInput | ListingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Listings.
     */
    cursor?: ListingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Listings.
     */
    distinct?: ListingsScalarFieldEnum | ListingsScalarFieldEnum[]
  }

  /**
   * Listings findFirstOrThrow
   */
  export type ListingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * Filter, which Listings to fetch.
     */
    where?: ListingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingsOrderByWithRelationInput | ListingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Listings.
     */
    cursor?: ListingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Listings.
     */
    distinct?: ListingsScalarFieldEnum | ListingsScalarFieldEnum[]
  }

  /**
   * Listings findMany
   */
  export type ListingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * Filter, which Listings to fetch.
     */
    where?: ListingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingsOrderByWithRelationInput | ListingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Listings.
     */
    cursor?: ListingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    distinct?: ListingsScalarFieldEnum | ListingsScalarFieldEnum[]
  }

  /**
   * Listings create
   */
  export type ListingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * The data needed to create a Listings.
     */
    data: XOR<ListingsCreateInput, ListingsUncheckedCreateInput>
  }

  /**
   * Listings createMany
   */
  export type ListingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Listings.
     */
    data: ListingsCreateManyInput | ListingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Listings createManyAndReturn
   */
  export type ListingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Listings.
     */
    data: ListingsCreateManyInput | ListingsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Listings update
   */
  export type ListingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * The data needed to update a Listings.
     */
    data: XOR<ListingsUpdateInput, ListingsUncheckedUpdateInput>
    /**
     * Choose, which Listings to update.
     */
    where: ListingsWhereUniqueInput
  }

  /**
   * Listings updateMany
   */
  export type ListingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Listings.
     */
    data: XOR<ListingsUpdateManyMutationInput, ListingsUncheckedUpdateManyInput>
    /**
     * Filter which Listings to update
     */
    where?: ListingsWhereInput
  }

  /**
   * Listings upsert
   */
  export type ListingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * The filter to search for the Listings to update in case it exists.
     */
    where: ListingsWhereUniqueInput
    /**
     * In case the Listings found by the `where` argument doesn't exist, create a new Listings with this data.
     */
    create: XOR<ListingsCreateInput, ListingsUncheckedCreateInput>
    /**
     * In case the Listings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ListingsUpdateInput, ListingsUncheckedUpdateInput>
  }

  /**
   * Listings delete
   */
  export type ListingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    /**
     * Filter which Listings to delete.
     */
    where: ListingsWhereUniqueInput
  }

  /**
   * Listings deleteMany
   */
  export type ListingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Listings to delete
     */
    where?: ListingsWhereInput
  }

  /**
   * Listings.availabilities
   */
  export type Listings$availabilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Availability
     */
    select?: AvailabilitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvailabilityInclude<ExtArgs> | null
    where?: AvailabilityWhereInput
    orderBy?: AvailabilityOrderByWithRelationInput | AvailabilityOrderByWithRelationInput[]
    cursor?: AvailabilityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AvailabilityScalarFieldEnum | AvailabilityScalarFieldEnum[]
  }

  /**
   * Listings.bookings
   */
  export type Listings$bookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    where?: BookingsWhereInput
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    cursor?: BookingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Listings.images
   */
  export type Listings$imagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    where?: ListingImagesWhereInput
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    cursor?: ListingImagesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ListingImagesScalarFieldEnum | ListingImagesScalarFieldEnum[]
  }

  /**
   * Listings.createdByUser
   */
  export type Listings$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Listings.updatedByUser
   */
  export type Listings$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Listings.reviews
   */
  export type Listings$reviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    where?: ReviewsWhereInput
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    cursor?: ReviewsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Listings without action
   */
  export type ListingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
  }


  /**
   * Model Reviews
   */

  export type AggregateReviews = {
    _count: ReviewsCountAggregateOutputType | null
    _avg: ReviewsAvgAggregateOutputType | null
    _sum: ReviewsSumAggregateOutputType | null
    _min: ReviewsMinAggregateOutputType | null
    _max: ReviewsMaxAggregateOutputType | null
  }

  export type ReviewsAvgAggregateOutputType = {
    id: number | null
    rating: number | null
    userId: number | null
    listingId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type ReviewsSumAggregateOutputType = {
    id: number | null
    rating: number | null
    userId: number | null
    listingId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type ReviewsMinAggregateOutputType = {
    id: number | null
    content: string | null
    rating: number | null
    userId: number | null
    listingId: number | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type ReviewsMaxAggregateOutputType = {
    id: number | null
    content: string | null
    rating: number | null
    userId: number | null
    listingId: number | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type ReviewsCountAggregateOutputType = {
    id: number
    content: number
    rating: number
    userId: number
    listingId: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type ReviewsAvgAggregateInputType = {
    id?: true
    rating?: true
    userId?: true
    listingId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ReviewsSumAggregateInputType = {
    id?: true
    rating?: true
    userId?: true
    listingId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ReviewsMinAggregateInputType = {
    id?: true
    content?: true
    rating?: true
    userId?: true
    listingId?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type ReviewsMaxAggregateInputType = {
    id?: true
    content?: true
    rating?: true
    userId?: true
    listingId?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type ReviewsCountAggregateInputType = {
    id?: true
    content?: true
    rating?: true
    userId?: true
    listingId?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type ReviewsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reviews to aggregate.
     */
    where?: ReviewsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reviews to fetch.
     */
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReviewsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reviews.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reviews
    **/
    _count?: true | ReviewsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReviewsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReviewsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReviewsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReviewsMaxAggregateInputType
  }

  export type GetReviewsAggregateType<T extends ReviewsAggregateArgs> = {
        [P in keyof T & keyof AggregateReviews]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReviews[P]>
      : GetScalarType<T[P], AggregateReviews[P]>
  }




  export type ReviewsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewsWhereInput
    orderBy?: ReviewsOrderByWithAggregationInput | ReviewsOrderByWithAggregationInput[]
    by: ReviewsScalarFieldEnum[] | ReviewsScalarFieldEnum
    having?: ReviewsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReviewsCountAggregateInputType | true
    _avg?: ReviewsAvgAggregateInputType
    _sum?: ReviewsSumAggregateInputType
    _min?: ReviewsMinAggregateInputType
    _max?: ReviewsMaxAggregateInputType
  }

  export type ReviewsGroupByOutputType = {
    id: number
    content: string | null
    rating: number | null
    userId: number | null
    listingId: number | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: ReviewsCountAggregateOutputType | null
    _avg: ReviewsAvgAggregateOutputType | null
    _sum: ReviewsSumAggregateOutputType | null
    _min: ReviewsMinAggregateOutputType | null
    _max: ReviewsMaxAggregateOutputType | null
  }

  type GetReviewsGroupByPayload<T extends ReviewsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReviewsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReviewsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReviewsGroupByOutputType[P]>
            : GetScalarType<T[P], ReviewsGroupByOutputType[P]>
        }
      >
    >


  export type ReviewsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    rating?: boolean
    userId?: boolean
    listingId?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Reviews$createdByUserArgs<ExtArgs>
    listing?: boolean | Reviews$listingArgs<ExtArgs>
    updatedByUser?: boolean | Reviews$updatedByUserArgs<ExtArgs>
    user?: boolean | Reviews$userArgs<ExtArgs>
  }, ExtArgs["result"]["reviews"]>

  export type ReviewsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    rating?: boolean
    userId?: boolean
    listingId?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Reviews$createdByUserArgs<ExtArgs>
    listing?: boolean | Reviews$listingArgs<ExtArgs>
    updatedByUser?: boolean | Reviews$updatedByUserArgs<ExtArgs>
    user?: boolean | Reviews$userArgs<ExtArgs>
  }, ExtArgs["result"]["reviews"]>

  export type ReviewsSelectScalar = {
    id?: boolean
    content?: boolean
    rating?: boolean
    userId?: boolean
    listingId?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type ReviewsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Reviews$createdByUserArgs<ExtArgs>
    listing?: boolean | Reviews$listingArgs<ExtArgs>
    updatedByUser?: boolean | Reviews$updatedByUserArgs<ExtArgs>
    user?: boolean | Reviews$userArgs<ExtArgs>
  }
  export type ReviewsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Reviews$createdByUserArgs<ExtArgs>
    listing?: boolean | Reviews$listingArgs<ExtArgs>
    updatedByUser?: boolean | Reviews$updatedByUserArgs<ExtArgs>
    user?: boolean | Reviews$userArgs<ExtArgs>
  }

  export type $ReviewsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Reviews"
    objects: {
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      listing: Prisma.$ListingsPayload<ExtArgs> | null
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
      user: Prisma.$UsersPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      content: string | null
      rating: number | null
      userId: number | null
      listingId: number | null
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["reviews"]>
    composites: {}
  }

  type ReviewsGetPayload<S extends boolean | null | undefined | ReviewsDefaultArgs> = $Result.GetResult<Prisma.$ReviewsPayload, S>

  type ReviewsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ReviewsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ReviewsCountAggregateInputType | true
    }

  export interface ReviewsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Reviews'], meta: { name: 'Reviews' } }
    /**
     * Find zero or one Reviews that matches the filter.
     * @param {ReviewsFindUniqueArgs} args - Arguments to find a Reviews
     * @example
     * // Get one Reviews
     * const reviews = await prisma.reviews.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReviewsFindUniqueArgs>(args: SelectSubset<T, ReviewsFindUniqueArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Reviews that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ReviewsFindUniqueOrThrowArgs} args - Arguments to find a Reviews
     * @example
     * // Get one Reviews
     * const reviews = await prisma.reviews.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReviewsFindUniqueOrThrowArgs>(args: SelectSubset<T, ReviewsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Reviews that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsFindFirstArgs} args - Arguments to find a Reviews
     * @example
     * // Get one Reviews
     * const reviews = await prisma.reviews.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReviewsFindFirstArgs>(args?: SelectSubset<T, ReviewsFindFirstArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Reviews that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsFindFirstOrThrowArgs} args - Arguments to find a Reviews
     * @example
     * // Get one Reviews
     * const reviews = await prisma.reviews.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReviewsFindFirstOrThrowArgs>(args?: SelectSubset<T, ReviewsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Reviews that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reviews
     * const reviews = await prisma.reviews.findMany()
     * 
     * // Get first 10 Reviews
     * const reviews = await prisma.reviews.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reviewsWithIdOnly = await prisma.reviews.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReviewsFindManyArgs>(args?: SelectSubset<T, ReviewsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Reviews.
     * @param {ReviewsCreateArgs} args - Arguments to create a Reviews.
     * @example
     * // Create one Reviews
     * const Reviews = await prisma.reviews.create({
     *   data: {
     *     // ... data to create a Reviews
     *   }
     * })
     * 
     */
    create<T extends ReviewsCreateArgs>(args: SelectSubset<T, ReviewsCreateArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Reviews.
     * @param {ReviewsCreateManyArgs} args - Arguments to create many Reviews.
     * @example
     * // Create many Reviews
     * const reviews = await prisma.reviews.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReviewsCreateManyArgs>(args?: SelectSubset<T, ReviewsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reviews and returns the data saved in the database.
     * @param {ReviewsCreateManyAndReturnArgs} args - Arguments to create many Reviews.
     * @example
     * // Create many Reviews
     * const reviews = await prisma.reviews.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reviews and only return the `id`
     * const reviewsWithIdOnly = await prisma.reviews.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReviewsCreateManyAndReturnArgs>(args?: SelectSubset<T, ReviewsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Reviews.
     * @param {ReviewsDeleteArgs} args - Arguments to delete one Reviews.
     * @example
     * // Delete one Reviews
     * const Reviews = await prisma.reviews.delete({
     *   where: {
     *     // ... filter to delete one Reviews
     *   }
     * })
     * 
     */
    delete<T extends ReviewsDeleteArgs>(args: SelectSubset<T, ReviewsDeleteArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Reviews.
     * @param {ReviewsUpdateArgs} args - Arguments to update one Reviews.
     * @example
     * // Update one Reviews
     * const reviews = await prisma.reviews.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReviewsUpdateArgs>(args: SelectSubset<T, ReviewsUpdateArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Reviews.
     * @param {ReviewsDeleteManyArgs} args - Arguments to filter Reviews to delete.
     * @example
     * // Delete a few Reviews
     * const { count } = await prisma.reviews.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReviewsDeleteManyArgs>(args?: SelectSubset<T, ReviewsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reviews.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reviews
     * const reviews = await prisma.reviews.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReviewsUpdateManyArgs>(args: SelectSubset<T, ReviewsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Reviews.
     * @param {ReviewsUpsertArgs} args - Arguments to update or create a Reviews.
     * @example
     * // Update or create a Reviews
     * const reviews = await prisma.reviews.upsert({
     *   create: {
     *     // ... data to create a Reviews
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reviews we want to update
     *   }
     * })
     */
    upsert<T extends ReviewsUpsertArgs>(args: SelectSubset<T, ReviewsUpsertArgs<ExtArgs>>): Prisma__ReviewsClient<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Reviews.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsCountArgs} args - Arguments to filter Reviews to count.
     * @example
     * // Count the number of Reviews
     * const count = await prisma.reviews.count({
     *   where: {
     *     // ... the filter for the Reviews we want to count
     *   }
     * })
    **/
    count<T extends ReviewsCountArgs>(
      args?: Subset<T, ReviewsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReviewsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reviews.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReviewsAggregateArgs>(args: Subset<T, ReviewsAggregateArgs>): Prisma.PrismaPromise<GetReviewsAggregateType<T>>

    /**
     * Group by Reviews.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReviewsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReviewsGroupByArgs['orderBy'] }
        : { orderBy?: ReviewsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReviewsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReviewsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Reviews model
   */
  readonly fields: ReviewsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Reviews.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReviewsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdByUser<T extends Reviews$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, Reviews$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    listing<T extends Reviews$listingArgs<ExtArgs> = {}>(args?: Subset<T, Reviews$listingArgs<ExtArgs>>): Prisma__ListingsClient<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    updatedByUser<T extends Reviews$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, Reviews$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    user<T extends Reviews$userArgs<ExtArgs> = {}>(args?: Subset<T, Reviews$userArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Reviews model
   */ 
  interface ReviewsFieldRefs {
    readonly id: FieldRef<"Reviews", 'Int'>
    readonly content: FieldRef<"Reviews", 'String'>
    readonly rating: FieldRef<"Reviews", 'Int'>
    readonly userId: FieldRef<"Reviews", 'Int'>
    readonly listingId: FieldRef<"Reviews", 'Int'>
    readonly createdAt: FieldRef<"Reviews", 'DateTime'>
    readonly createdBy: FieldRef<"Reviews", 'Int'>
    readonly updatedAt: FieldRef<"Reviews", 'DateTime'>
    readonly updatedBy: FieldRef<"Reviews", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Reviews findUnique
   */
  export type ReviewsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * Filter, which Reviews to fetch.
     */
    where: ReviewsWhereUniqueInput
  }

  /**
   * Reviews findUniqueOrThrow
   */
  export type ReviewsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * Filter, which Reviews to fetch.
     */
    where: ReviewsWhereUniqueInput
  }

  /**
   * Reviews findFirst
   */
  export type ReviewsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * Filter, which Reviews to fetch.
     */
    where?: ReviewsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reviews to fetch.
     */
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reviews.
     */
    cursor?: ReviewsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reviews.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reviews.
     */
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Reviews findFirstOrThrow
   */
  export type ReviewsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * Filter, which Reviews to fetch.
     */
    where?: ReviewsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reviews to fetch.
     */
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reviews.
     */
    cursor?: ReviewsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reviews.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reviews.
     */
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Reviews findMany
   */
  export type ReviewsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * Filter, which Reviews to fetch.
     */
    where?: ReviewsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reviews to fetch.
     */
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reviews.
     */
    cursor?: ReviewsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reviews.
     */
    skip?: number
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Reviews create
   */
  export type ReviewsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * The data needed to create a Reviews.
     */
    data?: XOR<ReviewsCreateInput, ReviewsUncheckedCreateInput>
  }

  /**
   * Reviews createMany
   */
  export type ReviewsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reviews.
     */
    data: ReviewsCreateManyInput | ReviewsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reviews createManyAndReturn
   */
  export type ReviewsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Reviews.
     */
    data: ReviewsCreateManyInput | ReviewsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Reviews update
   */
  export type ReviewsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * The data needed to update a Reviews.
     */
    data: XOR<ReviewsUpdateInput, ReviewsUncheckedUpdateInput>
    /**
     * Choose, which Reviews to update.
     */
    where: ReviewsWhereUniqueInput
  }

  /**
   * Reviews updateMany
   */
  export type ReviewsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reviews.
     */
    data: XOR<ReviewsUpdateManyMutationInput, ReviewsUncheckedUpdateManyInput>
    /**
     * Filter which Reviews to update
     */
    where?: ReviewsWhereInput
  }

  /**
   * Reviews upsert
   */
  export type ReviewsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * The filter to search for the Reviews to update in case it exists.
     */
    where: ReviewsWhereUniqueInput
    /**
     * In case the Reviews found by the `where` argument doesn't exist, create a new Reviews with this data.
     */
    create: XOR<ReviewsCreateInput, ReviewsUncheckedCreateInput>
    /**
     * In case the Reviews was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReviewsUpdateInput, ReviewsUncheckedUpdateInput>
  }

  /**
   * Reviews delete
   */
  export type ReviewsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    /**
     * Filter which Reviews to delete.
     */
    where: ReviewsWhereUniqueInput
  }

  /**
   * Reviews deleteMany
   */
  export type ReviewsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reviews to delete
     */
    where?: ReviewsWhereInput
  }

  /**
   * Reviews.createdByUser
   */
  export type Reviews$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Reviews.listing
   */
  export type Reviews$listingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    where?: ListingsWhereInput
  }

  /**
   * Reviews.updatedByUser
   */
  export type Reviews$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Reviews.user
   */
  export type Reviews$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Reviews without action
   */
  export type ReviewsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
  }


  /**
   * Model UserRole
   */

  export type AggregateUserRole = {
    _count: UserRoleCountAggregateOutputType | null
    _avg: UserRoleAvgAggregateOutputType | null
    _sum: UserRoleSumAggregateOutputType | null
    _min: UserRoleMinAggregateOutputType | null
    _max: UserRoleMaxAggregateOutputType | null
  }

  export type UserRoleAvgAggregateOutputType = {
    userId: number | null
    roleId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type UserRoleSumAggregateOutputType = {
    userId: number | null
    roleId: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type UserRoleMinAggregateOutputType = {
    userId: number | null
    roleId: number | null
    dateCreation: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type UserRoleMaxAggregateOutputType = {
    userId: number | null
    roleId: number | null
    dateCreation: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type UserRoleCountAggregateOutputType = {
    userId: number
    roleId: number
    dateCreation: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type UserRoleAvgAggregateInputType = {
    userId?: true
    roleId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type UserRoleSumAggregateInputType = {
    userId?: true
    roleId?: true
    createdBy?: true
    updatedBy?: true
  }

  export type UserRoleMinAggregateInputType = {
    userId?: true
    roleId?: true
    dateCreation?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type UserRoleMaxAggregateInputType = {
    userId?: true
    roleId?: true
    dateCreation?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type UserRoleCountAggregateInputType = {
    userId?: true
    roleId?: true
    dateCreation?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type UserRoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserRole to aggregate.
     */
    where?: UserRoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserRoles to fetch.
     */
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserRoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserRoles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserRoles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserRoles
    **/
    _count?: true | UserRoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserRoleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserRoleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserRoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserRoleMaxAggregateInputType
  }

  export type GetUserRoleAggregateType<T extends UserRoleAggregateArgs> = {
        [P in keyof T & keyof AggregateUserRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserRole[P]>
      : GetScalarType<T[P], AggregateUserRole[P]>
  }




  export type UserRoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserRoleWhereInput
    orderBy?: UserRoleOrderByWithAggregationInput | UserRoleOrderByWithAggregationInput[]
    by: UserRoleScalarFieldEnum[] | UserRoleScalarFieldEnum
    having?: UserRoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserRoleCountAggregateInputType | true
    _avg?: UserRoleAvgAggregateInputType
    _sum?: UserRoleSumAggregateInputType
    _min?: UserRoleMinAggregateInputType
    _max?: UserRoleMaxAggregateInputType
  }

  export type UserRoleGroupByOutputType = {
    userId: number
    roleId: number
    dateCreation: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: UserRoleCountAggregateOutputType | null
    _avg: UserRoleAvgAggregateOutputType | null
    _sum: UserRoleSumAggregateOutputType | null
    _min: UserRoleMinAggregateOutputType | null
    _max: UserRoleMaxAggregateOutputType | null
  }

  type GetUserRoleGroupByPayload<T extends UserRoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserRoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserRoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserRoleGroupByOutputType[P]>
            : GetScalarType<T[P], UserRoleGroupByOutputType[P]>
        }
      >
    >


  export type UserRoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    roleId?: boolean
    dateCreation?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | UserRole$createdByUserArgs<ExtArgs>
    role?: boolean | RolesDefaultArgs<ExtArgs>
    updatedByUser?: boolean | UserRole$updatedByUserArgs<ExtArgs>
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userRole"]>

  export type UserRoleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    roleId?: boolean
    dateCreation?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | UserRole$createdByUserArgs<ExtArgs>
    role?: boolean | RolesDefaultArgs<ExtArgs>
    updatedByUser?: boolean | UserRole$updatedByUserArgs<ExtArgs>
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userRole"]>

  export type UserRoleSelectScalar = {
    userId?: boolean
    roleId?: boolean
    dateCreation?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type UserRoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | UserRole$createdByUserArgs<ExtArgs>
    role?: boolean | RolesDefaultArgs<ExtArgs>
    updatedByUser?: boolean | UserRole$updatedByUserArgs<ExtArgs>
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }
  export type UserRoleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | UserRole$createdByUserArgs<ExtArgs>
    role?: boolean | RolesDefaultArgs<ExtArgs>
    updatedByUser?: boolean | UserRole$updatedByUserArgs<ExtArgs>
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }

  export type $UserRolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserRole"
    objects: {
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      role: Prisma.$RolesPayload<ExtArgs>
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
      user: Prisma.$UsersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: number
      roleId: number
      dateCreation: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["userRole"]>
    composites: {}
  }

  type UserRoleGetPayload<S extends boolean | null | undefined | UserRoleDefaultArgs> = $Result.GetResult<Prisma.$UserRolePayload, S>

  type UserRoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserRoleFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserRoleCountAggregateInputType | true
    }

  export interface UserRoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserRole'], meta: { name: 'UserRole' } }
    /**
     * Find zero or one UserRole that matches the filter.
     * @param {UserRoleFindUniqueArgs} args - Arguments to find a UserRole
     * @example
     * // Get one UserRole
     * const userRole = await prisma.userRole.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserRoleFindUniqueArgs>(args: SelectSubset<T, UserRoleFindUniqueArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one UserRole that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserRoleFindUniqueOrThrowArgs} args - Arguments to find a UserRole
     * @example
     * // Get one UserRole
     * const userRole = await prisma.userRole.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserRoleFindUniqueOrThrowArgs>(args: SelectSubset<T, UserRoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first UserRole that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleFindFirstArgs} args - Arguments to find a UserRole
     * @example
     * // Get one UserRole
     * const userRole = await prisma.userRole.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserRoleFindFirstArgs>(args?: SelectSubset<T, UserRoleFindFirstArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first UserRole that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleFindFirstOrThrowArgs} args - Arguments to find a UserRole
     * @example
     * // Get one UserRole
     * const userRole = await prisma.userRole.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserRoleFindFirstOrThrowArgs>(args?: SelectSubset<T, UserRoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more UserRoles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserRoles
     * const userRoles = await prisma.userRole.findMany()
     * 
     * // Get first 10 UserRoles
     * const userRoles = await prisma.userRole.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const userRoleWithUserIdOnly = await prisma.userRole.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends UserRoleFindManyArgs>(args?: SelectSubset<T, UserRoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a UserRole.
     * @param {UserRoleCreateArgs} args - Arguments to create a UserRole.
     * @example
     * // Create one UserRole
     * const UserRole = await prisma.userRole.create({
     *   data: {
     *     // ... data to create a UserRole
     *   }
     * })
     * 
     */
    create<T extends UserRoleCreateArgs>(args: SelectSubset<T, UserRoleCreateArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many UserRoles.
     * @param {UserRoleCreateManyArgs} args - Arguments to create many UserRoles.
     * @example
     * // Create many UserRoles
     * const userRole = await prisma.userRole.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserRoleCreateManyArgs>(args?: SelectSubset<T, UserRoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserRoles and returns the data saved in the database.
     * @param {UserRoleCreateManyAndReturnArgs} args - Arguments to create many UserRoles.
     * @example
     * // Create many UserRoles
     * const userRole = await prisma.userRole.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserRoles and only return the `userId`
     * const userRoleWithUserIdOnly = await prisma.userRole.createManyAndReturn({ 
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserRoleCreateManyAndReturnArgs>(args?: SelectSubset<T, UserRoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a UserRole.
     * @param {UserRoleDeleteArgs} args - Arguments to delete one UserRole.
     * @example
     * // Delete one UserRole
     * const UserRole = await prisma.userRole.delete({
     *   where: {
     *     // ... filter to delete one UserRole
     *   }
     * })
     * 
     */
    delete<T extends UserRoleDeleteArgs>(args: SelectSubset<T, UserRoleDeleteArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one UserRole.
     * @param {UserRoleUpdateArgs} args - Arguments to update one UserRole.
     * @example
     * // Update one UserRole
     * const userRole = await prisma.userRole.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserRoleUpdateArgs>(args: SelectSubset<T, UserRoleUpdateArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more UserRoles.
     * @param {UserRoleDeleteManyArgs} args - Arguments to filter UserRoles to delete.
     * @example
     * // Delete a few UserRoles
     * const { count } = await prisma.userRole.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserRoleDeleteManyArgs>(args?: SelectSubset<T, UserRoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserRoles
     * const userRole = await prisma.userRole.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserRoleUpdateManyArgs>(args: SelectSubset<T, UserRoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one UserRole.
     * @param {UserRoleUpsertArgs} args - Arguments to update or create a UserRole.
     * @example
     * // Update or create a UserRole
     * const userRole = await prisma.userRole.upsert({
     *   create: {
     *     // ... data to create a UserRole
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserRole we want to update
     *   }
     * })
     */
    upsert<T extends UserRoleUpsertArgs>(args: SelectSubset<T, UserRoleUpsertArgs<ExtArgs>>): Prisma__UserRoleClient<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of UserRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleCountArgs} args - Arguments to filter UserRoles to count.
     * @example
     * // Count the number of UserRoles
     * const count = await prisma.userRole.count({
     *   where: {
     *     // ... the filter for the UserRoles we want to count
     *   }
     * })
    **/
    count<T extends UserRoleCountArgs>(
      args?: Subset<T, UserRoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserRoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserRoleAggregateArgs>(args: Subset<T, UserRoleAggregateArgs>): Prisma.PrismaPromise<GetUserRoleAggregateType<T>>

    /**
     * Group by UserRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserRoleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserRoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserRoleGroupByArgs['orderBy'] }
        : { orderBy?: UserRoleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserRoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserRole model
   */
  readonly fields: UserRoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserRole.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserRoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdByUser<T extends UserRole$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, UserRole$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    role<T extends RolesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RolesDefaultArgs<ExtArgs>>): Prisma__RolesClient<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    updatedByUser<T extends UserRole$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, UserRole$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    user<T extends UsersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsersDefaultArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserRole model
   */ 
  interface UserRoleFieldRefs {
    readonly userId: FieldRef<"UserRole", 'Int'>
    readonly roleId: FieldRef<"UserRole", 'Int'>
    readonly dateCreation: FieldRef<"UserRole", 'DateTime'>
    readonly createdBy: FieldRef<"UserRole", 'Int'>
    readonly updatedAt: FieldRef<"UserRole", 'DateTime'>
    readonly updatedBy: FieldRef<"UserRole", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * UserRole findUnique
   */
  export type UserRoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * Filter, which UserRole to fetch.
     */
    where: UserRoleWhereUniqueInput
  }

  /**
   * UserRole findUniqueOrThrow
   */
  export type UserRoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * Filter, which UserRole to fetch.
     */
    where: UserRoleWhereUniqueInput
  }

  /**
   * UserRole findFirst
   */
  export type UserRoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * Filter, which UserRole to fetch.
     */
    where?: UserRoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserRoles to fetch.
     */
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserRoles.
     */
    cursor?: UserRoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserRoles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserRoles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserRoles.
     */
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * UserRole findFirstOrThrow
   */
  export type UserRoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * Filter, which UserRole to fetch.
     */
    where?: UserRoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserRoles to fetch.
     */
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserRoles.
     */
    cursor?: UserRoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserRoles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserRoles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserRoles.
     */
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * UserRole findMany
   */
  export type UserRoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * Filter, which UserRoles to fetch.
     */
    where?: UserRoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserRoles to fetch.
     */
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserRoles.
     */
    cursor?: UserRoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserRoles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserRoles.
     */
    skip?: number
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * UserRole create
   */
  export type UserRoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * The data needed to create a UserRole.
     */
    data: XOR<UserRoleCreateInput, UserRoleUncheckedCreateInput>
  }

  /**
   * UserRole createMany
   */
  export type UserRoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserRoles.
     */
    data: UserRoleCreateManyInput | UserRoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserRole createManyAndReturn
   */
  export type UserRoleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many UserRoles.
     */
    data: UserRoleCreateManyInput | UserRoleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserRole update
   */
  export type UserRoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * The data needed to update a UserRole.
     */
    data: XOR<UserRoleUpdateInput, UserRoleUncheckedUpdateInput>
    /**
     * Choose, which UserRole to update.
     */
    where: UserRoleWhereUniqueInput
  }

  /**
   * UserRole updateMany
   */
  export type UserRoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserRoles.
     */
    data: XOR<UserRoleUpdateManyMutationInput, UserRoleUncheckedUpdateManyInput>
    /**
     * Filter which UserRoles to update
     */
    where?: UserRoleWhereInput
  }

  /**
   * UserRole upsert
   */
  export type UserRoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * The filter to search for the UserRole to update in case it exists.
     */
    where: UserRoleWhereUniqueInput
    /**
     * In case the UserRole found by the `where` argument doesn't exist, create a new UserRole with this data.
     */
    create: XOR<UserRoleCreateInput, UserRoleUncheckedCreateInput>
    /**
     * In case the UserRole was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserRoleUpdateInput, UserRoleUncheckedUpdateInput>
  }

  /**
   * UserRole delete
   */
  export type UserRoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    /**
     * Filter which UserRole to delete.
     */
    where: UserRoleWhereUniqueInput
  }

  /**
   * UserRole deleteMany
   */
  export type UserRoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserRoles to delete
     */
    where?: UserRoleWhereInput
  }

  /**
   * UserRole.createdByUser
   */
  export type UserRole$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * UserRole.updatedByUser
   */
  export type UserRole$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * UserRole without action
   */
  export type UserRoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
  }


  /**
   * Model Users
   */

  export type AggregateUsers = {
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  export type UsersAvgAggregateOutputType = {
    id: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type UsersSumAggregateOutputType = {
    id: number | null
    createdBy: number | null
    updatedBy: number | null
  }

  export type UsersMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    profilePicture: string | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type UsersMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    profilePicture: string | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
  }

  export type UsersCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    profilePicture: number
    createdAt: number
    createdBy: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type UsersAvgAggregateInputType = {
    id?: true
    createdBy?: true
    updatedBy?: true
  }

  export type UsersSumAggregateInputType = {
    id?: true
    createdBy?: true
    updatedBy?: true
  }

  export type UsersMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    profilePicture?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type UsersMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    profilePicture?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type UsersCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    profilePicture?: true
    createdAt?: true
    createdBy?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type UsersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to aggregate.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UsersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsersMaxAggregateInputType
  }

  export type GetUsersAggregateType<T extends UsersAggregateArgs> = {
        [P in keyof T & keyof AggregateUsers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsers[P]>
      : GetScalarType<T[P], AggregateUsers[P]>
  }




  export type UsersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsersWhereInput
    orderBy?: UsersOrderByWithAggregationInput | UsersOrderByWithAggregationInput[]
    by: UsersScalarFieldEnum[] | UsersScalarFieldEnum
    having?: UsersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsersCountAggregateInputType | true
    _avg?: UsersAvgAggregateInputType
    _sum?: UsersSumAggregateInputType
    _min?: UsersMinAggregateInputType
    _max?: UsersMaxAggregateInputType
  }

  export type UsersGroupByOutputType = {
    id: number
    name: string
    email: string
    password: string
    profilePicture: string | null
    createdAt: Date | null
    createdBy: number | null
    updatedAt: Date | null
    updatedBy: number | null
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  type GetUsersGroupByPayload<T extends UsersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsersGroupByOutputType[P]>
            : GetScalarType<T[P], UsersGroupByOutputType[P]>
        }
      >
    >


  export type UsersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    profilePicture?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdBookings?: boolean | Users$createdBookingsArgs<ExtArgs>
    updatedBookings?: boolean | Users$updatedBookingsArgs<ExtArgs>
    userBookings?: boolean | Users$userBookingsArgs<ExtArgs>
    createdListingImages?: boolean | Users$createdListingImagesArgs<ExtArgs>
    updatedListingImages?: boolean | Users$updatedListingImagesArgs<ExtArgs>
    createdListings?: boolean | Users$createdListingsArgs<ExtArgs>
    updatedListings?: boolean | Users$updatedListingsArgs<ExtArgs>
    createdReviews?: boolean | Users$createdReviewsArgs<ExtArgs>
    updatedReviews?: boolean | Users$updatedReviewsArgs<ExtArgs>
    userReviews?: boolean | Users$userReviewsArgs<ExtArgs>
    createdRoles?: boolean | Users$createdRolesArgs<ExtArgs>
    updatedRoles?: boolean | Users$updatedRolesArgs<ExtArgs>
    createdUserRoles?: boolean | Users$createdUserRolesArgs<ExtArgs>
    updatedUserRoles?: boolean | Users$updatedUserRolesArgs<ExtArgs>
    userRoles?: boolean | Users$userRolesArgs<ExtArgs>
    createdByUser?: boolean | Users$createdByUserArgs<ExtArgs>
    createdUsers?: boolean | Users$createdUsersArgs<ExtArgs>
    updatedByUser?: boolean | Users$updatedByUserArgs<ExtArgs>
    updatedUsers?: boolean | Users$updatedUsersArgs<ExtArgs>
    refreshToken?: boolean | Users$refreshTokenArgs<ExtArgs>
    resetToken?: boolean | Users$resetTokenArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>

  export type UsersSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    profilePicture?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
    createdByUser?: boolean | Users$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Users$updatedByUserArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>

  export type UsersSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    profilePicture?: boolean
    createdAt?: boolean
    createdBy?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type UsersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBookings?: boolean | Users$createdBookingsArgs<ExtArgs>
    updatedBookings?: boolean | Users$updatedBookingsArgs<ExtArgs>
    userBookings?: boolean | Users$userBookingsArgs<ExtArgs>
    createdListingImages?: boolean | Users$createdListingImagesArgs<ExtArgs>
    updatedListingImages?: boolean | Users$updatedListingImagesArgs<ExtArgs>
    createdListings?: boolean | Users$createdListingsArgs<ExtArgs>
    updatedListings?: boolean | Users$updatedListingsArgs<ExtArgs>
    createdReviews?: boolean | Users$createdReviewsArgs<ExtArgs>
    updatedReviews?: boolean | Users$updatedReviewsArgs<ExtArgs>
    userReviews?: boolean | Users$userReviewsArgs<ExtArgs>
    createdRoles?: boolean | Users$createdRolesArgs<ExtArgs>
    updatedRoles?: boolean | Users$updatedRolesArgs<ExtArgs>
    createdUserRoles?: boolean | Users$createdUserRolesArgs<ExtArgs>
    updatedUserRoles?: boolean | Users$updatedUserRolesArgs<ExtArgs>
    userRoles?: boolean | Users$userRolesArgs<ExtArgs>
    createdByUser?: boolean | Users$createdByUserArgs<ExtArgs>
    createdUsers?: boolean | Users$createdUsersArgs<ExtArgs>
    updatedByUser?: boolean | Users$updatedByUserArgs<ExtArgs>
    updatedUsers?: boolean | Users$updatedUsersArgs<ExtArgs>
    refreshToken?: boolean | Users$refreshTokenArgs<ExtArgs>
    resetToken?: boolean | Users$resetTokenArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UsersIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdByUser?: boolean | Users$createdByUserArgs<ExtArgs>
    updatedByUser?: boolean | Users$updatedByUserArgs<ExtArgs>
  }

  export type $UsersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Users"
    objects: {
      createdBookings: Prisma.$BookingsPayload<ExtArgs>[]
      updatedBookings: Prisma.$BookingsPayload<ExtArgs>[]
      userBookings: Prisma.$BookingsPayload<ExtArgs>[]
      createdListingImages: Prisma.$ListingImagesPayload<ExtArgs>[]
      updatedListingImages: Prisma.$ListingImagesPayload<ExtArgs>[]
      createdListings: Prisma.$ListingsPayload<ExtArgs>[]
      updatedListings: Prisma.$ListingsPayload<ExtArgs>[]
      createdReviews: Prisma.$ReviewsPayload<ExtArgs>[]
      updatedReviews: Prisma.$ReviewsPayload<ExtArgs>[]
      userReviews: Prisma.$ReviewsPayload<ExtArgs>[]
      createdRoles: Prisma.$RolesPayload<ExtArgs>[]
      updatedRoles: Prisma.$RolesPayload<ExtArgs>[]
      createdUserRoles: Prisma.$UserRolePayload<ExtArgs>[]
      updatedUserRoles: Prisma.$UserRolePayload<ExtArgs>[]
      userRoles: Prisma.$UserRolePayload<ExtArgs>[]
      createdByUser: Prisma.$UsersPayload<ExtArgs> | null
      createdUsers: Prisma.$UsersPayload<ExtArgs>[]
      updatedByUser: Prisma.$UsersPayload<ExtArgs> | null
      updatedUsers: Prisma.$UsersPayload<ExtArgs>[]
      refreshToken: Prisma.$RefreshTokenPayload<ExtArgs>[]
      resetToken: Prisma.$ResetTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      email: string
      password: string
      profilePicture: string | null
      createdAt: Date | null
      createdBy: number | null
      updatedAt: Date | null
      updatedBy: number | null
    }, ExtArgs["result"]["users"]>
    composites: {}
  }

  type UsersGetPayload<S extends boolean | null | undefined | UsersDefaultArgs> = $Result.GetResult<Prisma.$UsersPayload, S>

  type UsersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UsersFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UsersCountAggregateInputType | true
    }

  export interface UsersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Users'], meta: { name: 'Users' } }
    /**
     * Find zero or one Users that matches the filter.
     * @param {UsersFindUniqueArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsersFindUniqueArgs>(args: SelectSubset<T, UsersFindUniqueArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Users that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UsersFindUniqueOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsersFindUniqueOrThrowArgs>(args: SelectSubset<T, UsersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersFindFirstArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsersFindFirstArgs>(args?: SelectSubset<T, UsersFindFirstArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Users that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersFindFirstOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsersFindFirstOrThrowArgs>(args?: SelectSubset<T, UsersFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.users.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.users.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usersWithIdOnly = await prisma.users.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsersFindManyArgs>(args?: SelectSubset<T, UsersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Users.
     * @param {UsersCreateArgs} args - Arguments to create a Users.
     * @example
     * // Create one Users
     * const Users = await prisma.users.create({
     *   data: {
     *     // ... data to create a Users
     *   }
     * })
     * 
     */
    create<T extends UsersCreateArgs>(args: SelectSubset<T, UsersCreateArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UsersCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsersCreateManyArgs>(args?: SelectSubset<T, UsersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UsersCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const usersWithIdOnly = await prisma.users.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsersCreateManyAndReturnArgs>(args?: SelectSubset<T, UsersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Users.
     * @param {UsersDeleteArgs} args - Arguments to delete one Users.
     * @example
     * // Delete one Users
     * const Users = await prisma.users.delete({
     *   where: {
     *     // ... filter to delete one Users
     *   }
     * })
     * 
     */
    delete<T extends UsersDeleteArgs>(args: SelectSubset<T, UsersDeleteArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Users.
     * @param {UsersUpdateArgs} args - Arguments to update one Users.
     * @example
     * // Update one Users
     * const users = await prisma.users.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsersUpdateArgs>(args: SelectSubset<T, UsersUpdateArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UsersDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.users.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsersDeleteManyArgs>(args?: SelectSubset<T, UsersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const users = await prisma.users.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsersUpdateManyArgs>(args: SelectSubset<T, UsersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Users.
     * @param {UsersUpsertArgs} args - Arguments to update or create a Users.
     * @example
     * // Update or create a Users
     * const users = await prisma.users.upsert({
     *   create: {
     *     // ... data to create a Users
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Users we want to update
     *   }
     * })
     */
    upsert<T extends UsersUpsertArgs>(args: SelectSubset<T, UsersUpsertArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.users.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UsersCountArgs>(
      args?: Subset<T, UsersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsersAggregateArgs>(args: Subset<T, UsersAggregateArgs>): Prisma.PrismaPromise<GetUsersAggregateType<T>>

    /**
     * Group by Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsersGroupByArgs['orderBy'] }
        : { orderBy?: UsersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Users model
   */
  readonly fields: UsersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Users.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdBookings<T extends Users$createdBookingsArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdBookingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findMany"> | Null>
    updatedBookings<T extends Users$updatedBookingsArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedBookingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findMany"> | Null>
    userBookings<T extends Users$userBookingsArgs<ExtArgs> = {}>(args?: Subset<T, Users$userBookingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingsPayload<ExtArgs>, T, "findMany"> | Null>
    createdListingImages<T extends Users$createdListingImagesArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdListingImagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findMany"> | Null>
    updatedListingImages<T extends Users$updatedListingImagesArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedListingImagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingImagesPayload<ExtArgs>, T, "findMany"> | Null>
    createdListings<T extends Users$createdListingsArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdListingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findMany"> | Null>
    updatedListings<T extends Users$updatedListingsArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedListingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingsPayload<ExtArgs>, T, "findMany"> | Null>
    createdReviews<T extends Users$createdReviewsArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdReviewsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findMany"> | Null>
    updatedReviews<T extends Users$updatedReviewsArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedReviewsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findMany"> | Null>
    userReviews<T extends Users$userReviewsArgs<ExtArgs> = {}>(args?: Subset<T, Users$userReviewsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewsPayload<ExtArgs>, T, "findMany"> | Null>
    createdRoles<T extends Users$createdRolesArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdRolesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findMany"> | Null>
    updatedRoles<T extends Users$updatedRolesArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedRolesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findMany"> | Null>
    createdUserRoles<T extends Users$createdUserRolesArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdUserRolesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findMany"> | Null>
    updatedUserRoles<T extends Users$updatedUserRolesArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedUserRolesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findMany"> | Null>
    userRoles<T extends Users$userRolesArgs<ExtArgs> = {}>(args?: Subset<T, Users$userRolesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserRolePayload<ExtArgs>, T, "findMany"> | Null>
    createdByUser<T extends Users$createdByUserArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    createdUsers<T extends Users$createdUsersArgs<ExtArgs> = {}>(args?: Subset<T, Users$createdUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findMany"> | Null>
    updatedByUser<T extends Users$updatedByUserArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedByUserArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    updatedUsers<T extends Users$updatedUsersArgs<ExtArgs> = {}>(args?: Subset<T, Users$updatedUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findMany"> | Null>
    refreshToken<T extends Users$refreshTokenArgs<ExtArgs> = {}>(args?: Subset<T, Users$refreshTokenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany"> | Null>
    resetToken<T extends Users$resetTokenArgs<ExtArgs> = {}>(args?: Subset<T, Users$resetTokenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Users model
   */ 
  interface UsersFieldRefs {
    readonly id: FieldRef<"Users", 'Int'>
    readonly name: FieldRef<"Users", 'String'>
    readonly email: FieldRef<"Users", 'String'>
    readonly password: FieldRef<"Users", 'String'>
    readonly profilePicture: FieldRef<"Users", 'String'>
    readonly createdAt: FieldRef<"Users", 'DateTime'>
    readonly createdBy: FieldRef<"Users", 'Int'>
    readonly updatedAt: FieldRef<"Users", 'DateTime'>
    readonly updatedBy: FieldRef<"Users", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Users findUnique
   */
  export type UsersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users findUniqueOrThrow
   */
  export type UsersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users findFirst
   */
  export type UsersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users findFirstOrThrow
   */
  export type UsersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users findMany
   */
  export type UsersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users create
   */
  export type UsersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * The data needed to create a Users.
     */
    data: XOR<UsersCreateInput, UsersUncheckedCreateInput>
  }

  /**
   * Users createMany
   */
  export type UsersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UsersCreateManyInput | UsersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Users createManyAndReturn
   */
  export type UsersCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UsersCreateManyInput | UsersCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Users update
   */
  export type UsersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * The data needed to update a Users.
     */
    data: XOR<UsersUpdateInput, UsersUncheckedUpdateInput>
    /**
     * Choose, which Users to update.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users updateMany
   */
  export type UsersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UsersUpdateManyMutationInput, UsersUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UsersWhereInput
  }

  /**
   * Users upsert
   */
  export type UsersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * The filter to search for the Users to update in case it exists.
     */
    where: UsersWhereUniqueInput
    /**
     * In case the Users found by the `where` argument doesn't exist, create a new Users with this data.
     */
    create: XOR<UsersCreateInput, UsersUncheckedCreateInput>
    /**
     * In case the Users was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsersUpdateInput, UsersUncheckedUpdateInput>
  }

  /**
   * Users delete
   */
  export type UsersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter which Users to delete.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users deleteMany
   */
  export type UsersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UsersWhereInput
  }

  /**
   * Users.createdBookings
   */
  export type Users$createdBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    where?: BookingsWhereInput
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    cursor?: BookingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Users.updatedBookings
   */
  export type Users$updatedBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    where?: BookingsWhereInput
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    cursor?: BookingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Users.userBookings
   */
  export type Users$userBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bookings
     */
    select?: BookingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingsInclude<ExtArgs> | null
    where?: BookingsWhereInput
    orderBy?: BookingsOrderByWithRelationInput | BookingsOrderByWithRelationInput[]
    cursor?: BookingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingsScalarFieldEnum | BookingsScalarFieldEnum[]
  }

  /**
   * Users.createdListingImages
   */
  export type Users$createdListingImagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    where?: ListingImagesWhereInput
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    cursor?: ListingImagesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ListingImagesScalarFieldEnum | ListingImagesScalarFieldEnum[]
  }

  /**
   * Users.updatedListingImages
   */
  export type Users$updatedListingImagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingImages
     */
    select?: ListingImagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingImagesInclude<ExtArgs> | null
    where?: ListingImagesWhereInput
    orderBy?: ListingImagesOrderByWithRelationInput | ListingImagesOrderByWithRelationInput[]
    cursor?: ListingImagesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ListingImagesScalarFieldEnum | ListingImagesScalarFieldEnum[]
  }

  /**
   * Users.createdListings
   */
  export type Users$createdListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    where?: ListingsWhereInput
    orderBy?: ListingsOrderByWithRelationInput | ListingsOrderByWithRelationInput[]
    cursor?: ListingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ListingsScalarFieldEnum | ListingsScalarFieldEnum[]
  }

  /**
   * Users.updatedListings
   */
  export type Users$updatedListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listings
     */
    select?: ListingsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingsInclude<ExtArgs> | null
    where?: ListingsWhereInput
    orderBy?: ListingsOrderByWithRelationInput | ListingsOrderByWithRelationInput[]
    cursor?: ListingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ListingsScalarFieldEnum | ListingsScalarFieldEnum[]
  }

  /**
   * Users.createdReviews
   */
  export type Users$createdReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    where?: ReviewsWhereInput
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    cursor?: ReviewsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Users.updatedReviews
   */
  export type Users$updatedReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    where?: ReviewsWhereInput
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    cursor?: ReviewsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Users.userReviews
   */
  export type Users$userReviewsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reviews
     */
    select?: ReviewsSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewsInclude<ExtArgs> | null
    where?: ReviewsWhereInput
    orderBy?: ReviewsOrderByWithRelationInput | ReviewsOrderByWithRelationInput[]
    cursor?: ReviewsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReviewsScalarFieldEnum | ReviewsScalarFieldEnum[]
  }

  /**
   * Users.createdRoles
   */
  export type Users$createdRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    where?: RolesWhereInput
    orderBy?: RolesOrderByWithRelationInput | RolesOrderByWithRelationInput[]
    cursor?: RolesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * Users.updatedRoles
   */
  export type Users$updatedRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Roles
     */
    select?: RolesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolesInclude<ExtArgs> | null
    where?: RolesWhereInput
    orderBy?: RolesOrderByWithRelationInput | RolesOrderByWithRelationInput[]
    cursor?: RolesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * Users.createdUserRoles
   */
  export type Users$createdUserRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    where?: UserRoleWhereInput
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    cursor?: UserRoleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * Users.updatedUserRoles
   */
  export type Users$updatedUserRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    where?: UserRoleWhereInput
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    cursor?: UserRoleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * Users.userRoles
   */
  export type Users$userRolesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserRole
     */
    select?: UserRoleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserRoleInclude<ExtArgs> | null
    where?: UserRoleWhereInput
    orderBy?: UserRoleOrderByWithRelationInput | UserRoleOrderByWithRelationInput[]
    cursor?: UserRoleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserRoleScalarFieldEnum | UserRoleScalarFieldEnum[]
  }

  /**
   * Users.createdByUser
   */
  export type Users$createdByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Users.createdUsers
   */
  export type Users$createdUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    cursor?: UsersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users.updatedByUser
   */
  export type Users$updatedByUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Users.updatedUsers
   */
  export type Users$updatedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    cursor?: UsersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users.refreshToken
   */
  export type Users$refreshTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    cursor?: RefreshTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * Users.resetToken
   */
  export type Users$resetTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    where?: ResetTokenWhereInput
    orderBy?: ResetTokenOrderByWithRelationInput | ResetTokenOrderByWithRelationInput[]
    cursor?: ResetTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResetTokenScalarFieldEnum | ResetTokenScalarFieldEnum[]
  }

  /**
   * Users without action
   */
  export type UsersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
  }


  /**
   * Model RefreshToken
   */

  export type AggregateRefreshToken = {
    _count: RefreshTokenCountAggregateOutputType | null
    _avg: RefreshTokenAvgAggregateOutputType | null
    _sum: RefreshTokenSumAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  export type RefreshTokenAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type RefreshTokenSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type RefreshTokenMinAggregateOutputType = {
    id: number | null
    token: string | null
    userId: number | null
    createdAt: Date | null
  }

  export type RefreshTokenMaxAggregateOutputType = {
    id: number | null
    token: string | null
    userId: number | null
    createdAt: Date | null
  }

  export type RefreshTokenCountAggregateOutputType = {
    id: number
    token: number
    userId: number
    createdAt: number
    _all: number
  }


  export type RefreshTokenAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type RefreshTokenSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type RefreshTokenMinAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
  }

  export type RefreshTokenMaxAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
  }

  export type RefreshTokenCountAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
    _all?: true
  }

  export type RefreshTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshToken to aggregate.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RefreshTokens
    **/
    _count?: true | RefreshTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RefreshTokenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RefreshTokenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RefreshTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type GetRefreshTokenAggregateType<T extends RefreshTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateRefreshToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefreshToken[P]>
      : GetScalarType<T[P], AggregateRefreshToken[P]>
  }




  export type RefreshTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithAggregationInput | RefreshTokenOrderByWithAggregationInput[]
    by: RefreshTokenScalarFieldEnum[] | RefreshTokenScalarFieldEnum
    having?: RefreshTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RefreshTokenCountAggregateInputType | true
    _avg?: RefreshTokenAvgAggregateInputType
    _sum?: RefreshTokenSumAggregateInputType
    _min?: RefreshTokenMinAggregateInputType
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type RefreshTokenGroupByOutputType = {
    id: number
    token: string
    userId: number
    createdAt: Date
    _count: RefreshTokenCountAggregateOutputType | null
    _avg: RefreshTokenAvgAggregateOutputType | null
    _sum: RefreshTokenSumAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  type GetRefreshTokenGroupByPayload<T extends RefreshTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RefreshTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RefreshTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
            : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
        }
      >
    >


  export type RefreshTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectScalar = {
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
  }

  export type RefreshTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }
  export type RefreshTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }

  export type $RefreshTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RefreshToken"
    objects: {
      user: Prisma.$UsersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      token: string
      userId: number
      createdAt: Date
    }, ExtArgs["result"]["refreshToken"]>
    composites: {}
  }

  type RefreshTokenGetPayload<S extends boolean | null | undefined | RefreshTokenDefaultArgs> = $Result.GetResult<Prisma.$RefreshTokenPayload, S>

  type RefreshTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RefreshTokenFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RefreshTokenCountAggregateInputType | true
    }

  export interface RefreshTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RefreshToken'], meta: { name: 'RefreshToken' } }
    /**
     * Find zero or one RefreshToken that matches the filter.
     * @param {RefreshTokenFindUniqueArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefreshTokenFindUniqueArgs>(args: SelectSubset<T, RefreshTokenFindUniqueArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RefreshToken that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RefreshTokenFindUniqueOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefreshTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, RefreshTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RefreshToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefreshTokenFindFirstArgs>(args?: SelectSubset<T, RefreshTokenFindFirstArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RefreshToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefreshTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, RefreshTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RefreshTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany()
     * 
     * // Get first 10 RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RefreshTokenFindManyArgs>(args?: SelectSubset<T, RefreshTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RefreshToken.
     * @param {RefreshTokenCreateArgs} args - Arguments to create a RefreshToken.
     * @example
     * // Create one RefreshToken
     * const RefreshToken = await prisma.refreshToken.create({
     *   data: {
     *     // ... data to create a RefreshToken
     *   }
     * })
     * 
     */
    create<T extends RefreshTokenCreateArgs>(args: SelectSubset<T, RefreshTokenCreateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RefreshTokens.
     * @param {RefreshTokenCreateManyArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RefreshTokenCreateManyArgs>(args?: SelectSubset<T, RefreshTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RefreshTokens and returns the data saved in the database.
     * @param {RefreshTokenCreateManyAndReturnArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RefreshTokens and only return the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RefreshTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, RefreshTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RefreshToken.
     * @param {RefreshTokenDeleteArgs} args - Arguments to delete one RefreshToken.
     * @example
     * // Delete one RefreshToken
     * const RefreshToken = await prisma.refreshToken.delete({
     *   where: {
     *     // ... filter to delete one RefreshToken
     *   }
     * })
     * 
     */
    delete<T extends RefreshTokenDeleteArgs>(args: SelectSubset<T, RefreshTokenDeleteArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RefreshToken.
     * @param {RefreshTokenUpdateArgs} args - Arguments to update one RefreshToken.
     * @example
     * // Update one RefreshToken
     * const refreshToken = await prisma.refreshToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RefreshTokenUpdateArgs>(args: SelectSubset<T, RefreshTokenUpdateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RefreshTokens.
     * @param {RefreshTokenDeleteManyArgs} args - Arguments to filter RefreshTokens to delete.
     * @example
     * // Delete a few RefreshTokens
     * const { count } = await prisma.refreshToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RefreshTokenDeleteManyArgs>(args?: SelectSubset<T, RefreshTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RefreshTokens
     * const refreshToken = await prisma.refreshToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RefreshTokenUpdateManyArgs>(args: SelectSubset<T, RefreshTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RefreshToken.
     * @param {RefreshTokenUpsertArgs} args - Arguments to update or create a RefreshToken.
     * @example
     * // Update or create a RefreshToken
     * const refreshToken = await prisma.refreshToken.upsert({
     *   create: {
     *     // ... data to create a RefreshToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RefreshToken we want to update
     *   }
     * })
     */
    upsert<T extends RefreshTokenUpsertArgs>(args: SelectSubset<T, RefreshTokenUpsertArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenCountArgs} args - Arguments to filter RefreshTokens to count.
     * @example
     * // Count the number of RefreshTokens
     * const count = await prisma.refreshToken.count({
     *   where: {
     *     // ... the filter for the RefreshTokens we want to count
     *   }
     * })
    **/
    count<T extends RefreshTokenCountArgs>(
      args?: Subset<T, RefreshTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RefreshTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RefreshTokenAggregateArgs>(args: Subset<T, RefreshTokenAggregateArgs>): Prisma.PrismaPromise<GetRefreshTokenAggregateType<T>>

    /**
     * Group by RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RefreshTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RefreshTokenGroupByArgs['orderBy'] }
        : { orderBy?: RefreshTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RefreshTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefreshTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RefreshToken model
   */
  readonly fields: RefreshTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RefreshToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RefreshTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UsersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsersDefaultArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RefreshToken model
   */ 
  interface RefreshTokenFieldRefs {
    readonly id: FieldRef<"RefreshToken", 'Int'>
    readonly token: FieldRef<"RefreshToken", 'String'>
    readonly userId: FieldRef<"RefreshToken", 'Int'>
    readonly createdAt: FieldRef<"RefreshToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RefreshToken findUnique
   */
  export type RefreshTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findUniqueOrThrow
   */
  export type RefreshTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findFirst
   */
  export type RefreshTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findFirstOrThrow
   */
  export type RefreshTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findMany
   */
  export type RefreshTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshTokens to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken create
   */
  export type RefreshTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a RefreshToken.
     */
    data: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
  }

  /**
   * RefreshToken createMany
   */
  export type RefreshTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RefreshToken createManyAndReturn
   */
  export type RefreshTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefreshToken update
   */
  export type RefreshTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a RefreshToken.
     */
    data: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
    /**
     * Choose, which RefreshToken to update.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken updateMany
   */
  export type RefreshTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RefreshTokens.
     */
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyInput>
    /**
     * Filter which RefreshTokens to update
     */
    where?: RefreshTokenWhereInput
  }

  /**
   * RefreshToken upsert
   */
  export type RefreshTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the RefreshToken to update in case it exists.
     */
    where: RefreshTokenWhereUniqueInput
    /**
     * In case the RefreshToken found by the `where` argument doesn't exist, create a new RefreshToken with this data.
     */
    create: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
    /**
     * In case the RefreshToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
  }

  /**
   * RefreshToken delete
   */
  export type RefreshTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter which RefreshToken to delete.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken deleteMany
   */
  export type RefreshTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshTokens to delete
     */
    where?: RefreshTokenWhereInput
  }

  /**
   * RefreshToken without action
   */
  export type RefreshTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
  }


  /**
   * Model ResetToken
   */

  export type AggregateResetToken = {
    _count: ResetTokenCountAggregateOutputType | null
    _avg: ResetTokenAvgAggregateOutputType | null
    _sum: ResetTokenSumAggregateOutputType | null
    _min: ResetTokenMinAggregateOutputType | null
    _max: ResetTokenMaxAggregateOutputType | null
  }

  export type ResetTokenAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type ResetTokenSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type ResetTokenMinAggregateOutputType = {
    id: number | null
    token: string | null
    userId: number | null
    createdAt: Date | null
  }

  export type ResetTokenMaxAggregateOutputType = {
    id: number | null
    token: string | null
    userId: number | null
    createdAt: Date | null
  }

  export type ResetTokenCountAggregateOutputType = {
    id: number
    token: number
    userId: number
    createdAt: number
    _all: number
  }


  export type ResetTokenAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type ResetTokenSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type ResetTokenMinAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
  }

  export type ResetTokenMaxAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
  }

  export type ResetTokenCountAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
    _all?: true
  }

  export type ResetTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResetToken to aggregate.
     */
    where?: ResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResetTokens to fetch.
     */
    orderBy?: ResetTokenOrderByWithRelationInput | ResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResetTokens
    **/
    _count?: true | ResetTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResetTokenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResetTokenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResetTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResetTokenMaxAggregateInputType
  }

  export type GetResetTokenAggregateType<T extends ResetTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateResetToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResetToken[P]>
      : GetScalarType<T[P], AggregateResetToken[P]>
  }




  export type ResetTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResetTokenWhereInput
    orderBy?: ResetTokenOrderByWithAggregationInput | ResetTokenOrderByWithAggregationInput[]
    by: ResetTokenScalarFieldEnum[] | ResetTokenScalarFieldEnum
    having?: ResetTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResetTokenCountAggregateInputType | true
    _avg?: ResetTokenAvgAggregateInputType
    _sum?: ResetTokenSumAggregateInputType
    _min?: ResetTokenMinAggregateInputType
    _max?: ResetTokenMaxAggregateInputType
  }

  export type ResetTokenGroupByOutputType = {
    id: number
    token: string
    userId: number
    createdAt: Date
    _count: ResetTokenCountAggregateOutputType | null
    _avg: ResetTokenAvgAggregateOutputType | null
    _sum: ResetTokenSumAggregateOutputType | null
    _min: ResetTokenMinAggregateOutputType | null
    _max: ResetTokenMaxAggregateOutputType | null
  }

  type GetResetTokenGroupByPayload<T extends ResetTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResetTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResetTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResetTokenGroupByOutputType[P]>
            : GetScalarType<T[P], ResetTokenGroupByOutputType[P]>
        }
      >
    >


  export type ResetTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resetToken"]>

  export type ResetTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resetToken"]>

  export type ResetTokenSelectScalar = {
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
  }

  export type ResetTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }
  export type ResetTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UsersDefaultArgs<ExtArgs>
  }

  export type $ResetTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResetToken"
    objects: {
      user: Prisma.$UsersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      token: string
      userId: number
      createdAt: Date
    }, ExtArgs["result"]["resetToken"]>
    composites: {}
  }

  type ResetTokenGetPayload<S extends boolean | null | undefined | ResetTokenDefaultArgs> = $Result.GetResult<Prisma.$ResetTokenPayload, S>

  type ResetTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ResetTokenFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ResetTokenCountAggregateInputType | true
    }

  export interface ResetTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResetToken'], meta: { name: 'ResetToken' } }
    /**
     * Find zero or one ResetToken that matches the filter.
     * @param {ResetTokenFindUniqueArgs} args - Arguments to find a ResetToken
     * @example
     * // Get one ResetToken
     * const resetToken = await prisma.resetToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResetTokenFindUniqueArgs>(args: SelectSubset<T, ResetTokenFindUniqueArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ResetToken that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ResetTokenFindUniqueOrThrowArgs} args - Arguments to find a ResetToken
     * @example
     * // Get one ResetToken
     * const resetToken = await prisma.resetToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResetTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, ResetTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ResetToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenFindFirstArgs} args - Arguments to find a ResetToken
     * @example
     * // Get one ResetToken
     * const resetToken = await prisma.resetToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResetTokenFindFirstArgs>(args?: SelectSubset<T, ResetTokenFindFirstArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ResetToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenFindFirstOrThrowArgs} args - Arguments to find a ResetToken
     * @example
     * // Get one ResetToken
     * const resetToken = await prisma.resetToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResetTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, ResetTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ResetTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResetTokens
     * const resetTokens = await prisma.resetToken.findMany()
     * 
     * // Get first 10 ResetTokens
     * const resetTokens = await prisma.resetToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resetTokenWithIdOnly = await prisma.resetToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResetTokenFindManyArgs>(args?: SelectSubset<T, ResetTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ResetToken.
     * @param {ResetTokenCreateArgs} args - Arguments to create a ResetToken.
     * @example
     * // Create one ResetToken
     * const ResetToken = await prisma.resetToken.create({
     *   data: {
     *     // ... data to create a ResetToken
     *   }
     * })
     * 
     */
    create<T extends ResetTokenCreateArgs>(args: SelectSubset<T, ResetTokenCreateArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ResetTokens.
     * @param {ResetTokenCreateManyArgs} args - Arguments to create many ResetTokens.
     * @example
     * // Create many ResetTokens
     * const resetToken = await prisma.resetToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResetTokenCreateManyArgs>(args?: SelectSubset<T, ResetTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResetTokens and returns the data saved in the database.
     * @param {ResetTokenCreateManyAndReturnArgs} args - Arguments to create many ResetTokens.
     * @example
     * // Create many ResetTokens
     * const resetToken = await prisma.resetToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResetTokens and only return the `id`
     * const resetTokenWithIdOnly = await prisma.resetToken.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResetTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, ResetTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ResetToken.
     * @param {ResetTokenDeleteArgs} args - Arguments to delete one ResetToken.
     * @example
     * // Delete one ResetToken
     * const ResetToken = await prisma.resetToken.delete({
     *   where: {
     *     // ... filter to delete one ResetToken
     *   }
     * })
     * 
     */
    delete<T extends ResetTokenDeleteArgs>(args: SelectSubset<T, ResetTokenDeleteArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ResetToken.
     * @param {ResetTokenUpdateArgs} args - Arguments to update one ResetToken.
     * @example
     * // Update one ResetToken
     * const resetToken = await prisma.resetToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResetTokenUpdateArgs>(args: SelectSubset<T, ResetTokenUpdateArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ResetTokens.
     * @param {ResetTokenDeleteManyArgs} args - Arguments to filter ResetTokens to delete.
     * @example
     * // Delete a few ResetTokens
     * const { count } = await prisma.resetToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResetTokenDeleteManyArgs>(args?: SelectSubset<T, ResetTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResetTokens
     * const resetToken = await prisma.resetToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResetTokenUpdateManyArgs>(args: SelectSubset<T, ResetTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ResetToken.
     * @param {ResetTokenUpsertArgs} args - Arguments to update or create a ResetToken.
     * @example
     * // Update or create a ResetToken
     * const resetToken = await prisma.resetToken.upsert({
     *   create: {
     *     // ... data to create a ResetToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResetToken we want to update
     *   }
     * })
     */
    upsert<T extends ResetTokenUpsertArgs>(args: SelectSubset<T, ResetTokenUpsertArgs<ExtArgs>>): Prisma__ResetTokenClient<$Result.GetResult<Prisma.$ResetTokenPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenCountArgs} args - Arguments to filter ResetTokens to count.
     * @example
     * // Count the number of ResetTokens
     * const count = await prisma.resetToken.count({
     *   where: {
     *     // ... the filter for the ResetTokens we want to count
     *   }
     * })
    **/
    count<T extends ResetTokenCountArgs>(
      args?: Subset<T, ResetTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResetTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResetTokenAggregateArgs>(args: Subset<T, ResetTokenAggregateArgs>): Prisma.PrismaPromise<GetResetTokenAggregateType<T>>

    /**
     * Group by ResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResetTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResetTokenGroupByArgs['orderBy'] }
        : { orderBy?: ResetTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResetTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResetTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResetToken model
   */
  readonly fields: ResetTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResetToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResetTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UsersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsersDefaultArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResetToken model
   */ 
  interface ResetTokenFieldRefs {
    readonly id: FieldRef<"ResetToken", 'Int'>
    readonly token: FieldRef<"ResetToken", 'String'>
    readonly userId: FieldRef<"ResetToken", 'Int'>
    readonly createdAt: FieldRef<"ResetToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResetToken findUnique
   */
  export type ResetTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which ResetToken to fetch.
     */
    where: ResetTokenWhereUniqueInput
  }

  /**
   * ResetToken findUniqueOrThrow
   */
  export type ResetTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which ResetToken to fetch.
     */
    where: ResetTokenWhereUniqueInput
  }

  /**
   * ResetToken findFirst
   */
  export type ResetTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which ResetToken to fetch.
     */
    where?: ResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResetTokens to fetch.
     */
    orderBy?: ResetTokenOrderByWithRelationInput | ResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResetTokens.
     */
    cursor?: ResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResetTokens.
     */
    distinct?: ResetTokenScalarFieldEnum | ResetTokenScalarFieldEnum[]
  }

  /**
   * ResetToken findFirstOrThrow
   */
  export type ResetTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which ResetToken to fetch.
     */
    where?: ResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResetTokens to fetch.
     */
    orderBy?: ResetTokenOrderByWithRelationInput | ResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResetTokens.
     */
    cursor?: ResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResetTokens.
     */
    distinct?: ResetTokenScalarFieldEnum | ResetTokenScalarFieldEnum[]
  }

  /**
   * ResetToken findMany
   */
  export type ResetTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which ResetTokens to fetch.
     */
    where?: ResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResetTokens to fetch.
     */
    orderBy?: ResetTokenOrderByWithRelationInput | ResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResetTokens.
     */
    cursor?: ResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResetTokens.
     */
    skip?: number
    distinct?: ResetTokenScalarFieldEnum | ResetTokenScalarFieldEnum[]
  }

  /**
   * ResetToken create
   */
  export type ResetTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a ResetToken.
     */
    data: XOR<ResetTokenCreateInput, ResetTokenUncheckedCreateInput>
  }

  /**
   * ResetToken createMany
   */
  export type ResetTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResetTokens.
     */
    data: ResetTokenCreateManyInput | ResetTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResetToken createManyAndReturn
   */
  export type ResetTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ResetTokens.
     */
    data: ResetTokenCreateManyInput | ResetTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResetToken update
   */
  export type ResetTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a ResetToken.
     */
    data: XOR<ResetTokenUpdateInput, ResetTokenUncheckedUpdateInput>
    /**
     * Choose, which ResetToken to update.
     */
    where: ResetTokenWhereUniqueInput
  }

  /**
   * ResetToken updateMany
   */
  export type ResetTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResetTokens.
     */
    data: XOR<ResetTokenUpdateManyMutationInput, ResetTokenUncheckedUpdateManyInput>
    /**
     * Filter which ResetTokens to update
     */
    where?: ResetTokenWhereInput
  }

  /**
   * ResetToken upsert
   */
  export type ResetTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the ResetToken to update in case it exists.
     */
    where: ResetTokenWhereUniqueInput
    /**
     * In case the ResetToken found by the `where` argument doesn't exist, create a new ResetToken with this data.
     */
    create: XOR<ResetTokenCreateInput, ResetTokenUncheckedCreateInput>
    /**
     * In case the ResetToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResetTokenUpdateInput, ResetTokenUncheckedUpdateInput>
  }

  /**
   * ResetToken delete
   */
  export type ResetTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
    /**
     * Filter which ResetToken to delete.
     */
    where: ResetTokenWhereUniqueInput
  }

  /**
   * ResetToken deleteMany
   */
  export type ResetTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResetTokens to delete
     */
    where?: ResetTokenWhereInput
  }

  /**
   * ResetToken without action
   */
  export type ResetTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResetToken
     */
    select?: ResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResetTokenInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const RolesScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type RolesScalarFieldEnum = (typeof RolesScalarFieldEnum)[keyof typeof RolesScalarFieldEnum]


  export const AvailabilityScalarFieldEnum: {
    id: 'id',
    listingId: 'listingId',
    startDate: 'startDate',
    endDate: 'endDate',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type AvailabilityScalarFieldEnum = (typeof AvailabilityScalarFieldEnum)[keyof typeof AvailabilityScalarFieldEnum]


  export const BookingsScalarFieldEnum: {
    id: 'id',
    startDate: 'startDate',
    endDate: 'endDate',
    userId: 'userId',
    listingId: 'listingId',
    status: 'status',
    bookingDate: 'bookingDate',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type BookingsScalarFieldEnum = (typeof BookingsScalarFieldEnum)[keyof typeof BookingsScalarFieldEnum]


  export const ListingImagesScalarFieldEnum: {
    id: 'id',
    listingId: 'listingId',
    url: 'url',
    description: 'description',
    order: 'order',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type ListingImagesScalarFieldEnum = (typeof ListingImagesScalarFieldEnum)[keyof typeof ListingImagesScalarFieldEnum]


  export const ListingsScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    title: 'title',
    description: 'description',
    price: 'price',
    status: 'status',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy',
    address: 'address',
    city: 'city',
    country: 'country',
    propertytype: 'propertytype',
    area: 'area',
    capacity: 'capacity'
  };

  export type ListingsScalarFieldEnum = (typeof ListingsScalarFieldEnum)[keyof typeof ListingsScalarFieldEnum]


  export const ReviewsScalarFieldEnum: {
    id: 'id',
    content: 'content',
    rating: 'rating',
    userId: 'userId',
    listingId: 'listingId',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type ReviewsScalarFieldEnum = (typeof ReviewsScalarFieldEnum)[keyof typeof ReviewsScalarFieldEnum]


  export const UserRoleScalarFieldEnum: {
    userId: 'userId',
    roleId: 'roleId',
    dateCreation: 'dateCreation',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type UserRoleScalarFieldEnum = (typeof UserRoleScalarFieldEnum)[keyof typeof UserRoleScalarFieldEnum]


  export const UsersScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    profilePicture: 'profilePicture',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum]


  export const RefreshTokenScalarFieldEnum: {
    id: 'id',
    token: 'token',
    userId: 'userId',
    createdAt: 'createdAt'
  };

  export type RefreshTokenScalarFieldEnum = (typeof RefreshTokenScalarFieldEnum)[keyof typeof RefreshTokenScalarFieldEnum]


  export const ResetTokenScalarFieldEnum: {
    id: 'id',
    token: 'token',
    userId: 'userId',
    createdAt: 'createdAt'
  };

  export type ResetTokenScalarFieldEnum = (typeof ResetTokenScalarFieldEnum)[keyof typeof ResetTokenScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'bookingstatus'
   */
  export type EnumbookingstatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'bookingstatus'>
    


  /**
   * Reference to a field of type 'bookingstatus[]'
   */
  export type ListEnumbookingstatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'bookingstatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'listingstatus'
   */
  export type EnumlistingstatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'listingstatus'>
    


  /**
   * Reference to a field of type 'listingstatus[]'
   */
  export type ListEnumlistingstatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'listingstatus[]'>
    


  /**
   * Reference to a field of type 'propertytype'
   */
  export type EnumpropertytypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'propertytype'>
    


  /**
   * Reference to a field of type 'propertytype[]'
   */
  export type ListEnumpropertytypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'propertytype[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type RolesWhereInput = {
    AND?: RolesWhereInput | RolesWhereInput[]
    OR?: RolesWhereInput[]
    NOT?: RolesWhereInput | RolesWhereInput[]
    id?: IntFilter<"Roles"> | number
    name?: StringNullableFilter<"Roles"> | string | null
    createdAt?: DateTimeNullableFilter<"Roles"> | Date | string | null
    createdBy?: IntNullableFilter<"Roles"> | number | null
    updatedAt?: DateTimeNullableFilter<"Roles"> | Date | string | null
    updatedBy?: IntNullableFilter<"Roles"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    userRoles?: UserRoleListRelationFilter
  }

  export type RolesOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdByUser?: UsersOrderByWithRelationInput
    updatedByUser?: UsersOrderByWithRelationInput
    userRoles?: UserRoleOrderByRelationAggregateInput
  }

  export type RolesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: RolesWhereInput | RolesWhereInput[]
    OR?: RolesWhereInput[]
    NOT?: RolesWhereInput | RolesWhereInput[]
    createdAt?: DateTimeNullableFilter<"Roles"> | Date | string | null
    createdBy?: IntNullableFilter<"Roles"> | number | null
    updatedAt?: DateTimeNullableFilter<"Roles"> | Date | string | null
    updatedBy?: IntNullableFilter<"Roles"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    userRoles?: UserRoleListRelationFilter
  }, "id" | "name">

  export type RolesOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: RolesCountOrderByAggregateInput
    _avg?: RolesAvgOrderByAggregateInput
    _max?: RolesMaxOrderByAggregateInput
    _min?: RolesMinOrderByAggregateInput
    _sum?: RolesSumOrderByAggregateInput
  }

  export type RolesScalarWhereWithAggregatesInput = {
    AND?: RolesScalarWhereWithAggregatesInput | RolesScalarWhereWithAggregatesInput[]
    OR?: RolesScalarWhereWithAggregatesInput[]
    NOT?: RolesScalarWhereWithAggregatesInput | RolesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Roles"> | number
    name?: StringNullableWithAggregatesFilter<"Roles"> | string | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Roles"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"Roles"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Roles"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"Roles"> | number | null
  }

  export type AvailabilityWhereInput = {
    AND?: AvailabilityWhereInput | AvailabilityWhereInput[]
    OR?: AvailabilityWhereInput[]
    NOT?: AvailabilityWhereInput | AvailabilityWhereInput[]
    id?: IntFilter<"Availability"> | number
    listingId?: IntFilter<"Availability"> | number
    startDate?: DateTimeFilter<"Availability"> | Date | string
    endDate?: DateTimeFilter<"Availability"> | Date | string
    createdAt?: DateTimeNullableFilter<"Availability"> | Date | string | null
    createdBy?: IntNullableFilter<"Availability"> | number | null
    updatedAt?: DateTimeNullableFilter<"Availability"> | Date | string | null
    updatedBy?: IntNullableFilter<"Availability"> | number | null
    listing?: XOR<ListingsScalarRelationFilter, ListingsWhereInput>
  }

  export type AvailabilityOrderByWithRelationInput = {
    id?: SortOrder
    listingId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    listing?: ListingsOrderByWithRelationInput
  }

  export type AvailabilityWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AvailabilityWhereInput | AvailabilityWhereInput[]
    OR?: AvailabilityWhereInput[]
    NOT?: AvailabilityWhereInput | AvailabilityWhereInput[]
    listingId?: IntFilter<"Availability"> | number
    startDate?: DateTimeFilter<"Availability"> | Date | string
    endDate?: DateTimeFilter<"Availability"> | Date | string
    createdAt?: DateTimeNullableFilter<"Availability"> | Date | string | null
    createdBy?: IntNullableFilter<"Availability"> | number | null
    updatedAt?: DateTimeNullableFilter<"Availability"> | Date | string | null
    updatedBy?: IntNullableFilter<"Availability"> | number | null
    listing?: XOR<ListingsScalarRelationFilter, ListingsWhereInput>
  }, "id">

  export type AvailabilityOrderByWithAggregationInput = {
    id?: SortOrder
    listingId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: AvailabilityCountOrderByAggregateInput
    _avg?: AvailabilityAvgOrderByAggregateInput
    _max?: AvailabilityMaxOrderByAggregateInput
    _min?: AvailabilityMinOrderByAggregateInput
    _sum?: AvailabilitySumOrderByAggregateInput
  }

  export type AvailabilityScalarWhereWithAggregatesInput = {
    AND?: AvailabilityScalarWhereWithAggregatesInput | AvailabilityScalarWhereWithAggregatesInput[]
    OR?: AvailabilityScalarWhereWithAggregatesInput[]
    NOT?: AvailabilityScalarWhereWithAggregatesInput | AvailabilityScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Availability"> | number
    listingId?: IntWithAggregatesFilter<"Availability"> | number
    startDate?: DateTimeWithAggregatesFilter<"Availability"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"Availability"> | Date | string
    createdAt?: DateTimeNullableWithAggregatesFilter<"Availability"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"Availability"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Availability"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"Availability"> | number | null
  }

  export type BookingsWhereInput = {
    AND?: BookingsWhereInput | BookingsWhereInput[]
    OR?: BookingsWhereInput[]
    NOT?: BookingsWhereInput | BookingsWhereInput[]
    id?: IntFilter<"Bookings"> | number
    startDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    userId?: IntNullableFilter<"Bookings"> | number | null
    listingId?: IntNullableFilter<"Bookings"> | number | null
    status?: EnumbookingstatusNullableFilter<"Bookings"> | $Enums.bookingstatus | null
    bookingDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    createdAt?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    createdBy?: IntNullableFilter<"Bookings"> | number | null
    updatedAt?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    updatedBy?: IntNullableFilter<"Bookings"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    listing?: XOR<ListingsNullableScalarRelationFilter, ListingsWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    user?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
  }

  export type BookingsOrderByWithRelationInput = {
    id?: SortOrder
    startDate?: SortOrderInput | SortOrder
    endDate?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    listingId?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    bookingDate?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdByUser?: UsersOrderByWithRelationInput
    listing?: ListingsOrderByWithRelationInput
    updatedByUser?: UsersOrderByWithRelationInput
    user?: UsersOrderByWithRelationInput
  }

  export type BookingsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BookingsWhereInput | BookingsWhereInput[]
    OR?: BookingsWhereInput[]
    NOT?: BookingsWhereInput | BookingsWhereInput[]
    startDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    userId?: IntNullableFilter<"Bookings"> | number | null
    listingId?: IntNullableFilter<"Bookings"> | number | null
    status?: EnumbookingstatusNullableFilter<"Bookings"> | $Enums.bookingstatus | null
    bookingDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    createdAt?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    createdBy?: IntNullableFilter<"Bookings"> | number | null
    updatedAt?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    updatedBy?: IntNullableFilter<"Bookings"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    listing?: XOR<ListingsNullableScalarRelationFilter, ListingsWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    user?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
  }, "id">

  export type BookingsOrderByWithAggregationInput = {
    id?: SortOrder
    startDate?: SortOrderInput | SortOrder
    endDate?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    listingId?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    bookingDate?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: BookingsCountOrderByAggregateInput
    _avg?: BookingsAvgOrderByAggregateInput
    _max?: BookingsMaxOrderByAggregateInput
    _min?: BookingsMinOrderByAggregateInput
    _sum?: BookingsSumOrderByAggregateInput
  }

  export type BookingsScalarWhereWithAggregatesInput = {
    AND?: BookingsScalarWhereWithAggregatesInput | BookingsScalarWhereWithAggregatesInput[]
    OR?: BookingsScalarWhereWithAggregatesInput[]
    NOT?: BookingsScalarWhereWithAggregatesInput | BookingsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Bookings"> | number
    startDate?: DateTimeNullableWithAggregatesFilter<"Bookings"> | Date | string | null
    endDate?: DateTimeNullableWithAggregatesFilter<"Bookings"> | Date | string | null
    userId?: IntNullableWithAggregatesFilter<"Bookings"> | number | null
    listingId?: IntNullableWithAggregatesFilter<"Bookings"> | number | null
    status?: EnumbookingstatusNullableWithAggregatesFilter<"Bookings"> | $Enums.bookingstatus | null
    bookingDate?: DateTimeNullableWithAggregatesFilter<"Bookings"> | Date | string | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Bookings"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"Bookings"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Bookings"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"Bookings"> | number | null
  }

  export type ListingImagesWhereInput = {
    AND?: ListingImagesWhereInput | ListingImagesWhereInput[]
    OR?: ListingImagesWhereInput[]
    NOT?: ListingImagesWhereInput | ListingImagesWhereInput[]
    id?: IntFilter<"ListingImages"> | number
    listingId?: IntNullableFilter<"ListingImages"> | number | null
    url?: StringNullableFilter<"ListingImages"> | string | null
    description?: StringNullableFilter<"ListingImages"> | string | null
    order?: IntNullableFilter<"ListingImages"> | number | null
    createdAt?: DateTimeNullableFilter<"ListingImages"> | Date | string | null
    createdBy?: IntNullableFilter<"ListingImages"> | number | null
    updatedAt?: DateTimeNullableFilter<"ListingImages"> | Date | string | null
    updatedBy?: IntNullableFilter<"ListingImages"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    listing?: XOR<ListingsNullableScalarRelationFilter, ListingsWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
  }

  export type ListingImagesOrderByWithRelationInput = {
    id?: SortOrder
    listingId?: SortOrderInput | SortOrder
    url?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    order?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdByUser?: UsersOrderByWithRelationInput
    listing?: ListingsOrderByWithRelationInput
    updatedByUser?: UsersOrderByWithRelationInput
  }

  export type ListingImagesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ListingImagesWhereInput | ListingImagesWhereInput[]
    OR?: ListingImagesWhereInput[]
    NOT?: ListingImagesWhereInput | ListingImagesWhereInput[]
    listingId?: IntNullableFilter<"ListingImages"> | number | null
    url?: StringNullableFilter<"ListingImages"> | string | null
    description?: StringNullableFilter<"ListingImages"> | string | null
    order?: IntNullableFilter<"ListingImages"> | number | null
    createdAt?: DateTimeNullableFilter<"ListingImages"> | Date | string | null
    createdBy?: IntNullableFilter<"ListingImages"> | number | null
    updatedAt?: DateTimeNullableFilter<"ListingImages"> | Date | string | null
    updatedBy?: IntNullableFilter<"ListingImages"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    listing?: XOR<ListingsNullableScalarRelationFilter, ListingsWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
  }, "id">

  export type ListingImagesOrderByWithAggregationInput = {
    id?: SortOrder
    listingId?: SortOrderInput | SortOrder
    url?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    order?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: ListingImagesCountOrderByAggregateInput
    _avg?: ListingImagesAvgOrderByAggregateInput
    _max?: ListingImagesMaxOrderByAggregateInput
    _min?: ListingImagesMinOrderByAggregateInput
    _sum?: ListingImagesSumOrderByAggregateInput
  }

  export type ListingImagesScalarWhereWithAggregatesInput = {
    AND?: ListingImagesScalarWhereWithAggregatesInput | ListingImagesScalarWhereWithAggregatesInput[]
    OR?: ListingImagesScalarWhereWithAggregatesInput[]
    NOT?: ListingImagesScalarWhereWithAggregatesInput | ListingImagesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ListingImages"> | number
    listingId?: IntNullableWithAggregatesFilter<"ListingImages"> | number | null
    url?: StringNullableWithAggregatesFilter<"ListingImages"> | string | null
    description?: StringNullableWithAggregatesFilter<"ListingImages"> | string | null
    order?: IntNullableWithAggregatesFilter<"ListingImages"> | number | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"ListingImages"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"ListingImages"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"ListingImages"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"ListingImages"> | number | null
  }

  export type ListingsWhereInput = {
    AND?: ListingsWhereInput | ListingsWhereInput[]
    OR?: ListingsWhereInput[]
    NOT?: ListingsWhereInput | ListingsWhereInput[]
    id?: IntFilter<"Listings"> | number
    userId?: IntFilter<"Listings"> | number
    title?: StringFilter<"Listings"> | string
    description?: StringNullableFilter<"Listings"> | string | null
    price?: DecimalFilter<"Listings"> | Decimal | DecimalJsLike | number | string
    status?: EnumlistingstatusNullableFilter<"Listings"> | $Enums.listingstatus | null
    createdAt?: DateTimeNullableFilter<"Listings"> | Date | string | null
    createdBy?: IntNullableFilter<"Listings"> | number | null
    updatedAt?: DateTimeNullableFilter<"Listings"> | Date | string | null
    updatedBy?: IntNullableFilter<"Listings"> | number | null
    address?: StringNullableFilter<"Listings"> | string | null
    city?: StringNullableFilter<"Listings"> | string | null
    country?: StringNullableFilter<"Listings"> | string | null
    propertytype?: EnumpropertytypeNullableFilter<"Listings"> | $Enums.propertytype | null
    area?: DecimalNullableFilter<"Listings"> | Decimal | DecimalJsLike | number | string | null
    capacity?: IntNullableFilter<"Listings"> | number | null
    availabilities?: AvailabilityListRelationFilter
    bookings?: BookingsListRelationFilter
    images?: ListingImagesListRelationFilter
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    reviews?: ReviewsListRelationFilter
  }

  export type ListingsOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    status?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    country?: SortOrderInput | SortOrder
    propertytype?: SortOrderInput | SortOrder
    area?: SortOrderInput | SortOrder
    capacity?: SortOrderInput | SortOrder
    availabilities?: AvailabilityOrderByRelationAggregateInput
    bookings?: BookingsOrderByRelationAggregateInput
    images?: ListingImagesOrderByRelationAggregateInput
    createdByUser?: UsersOrderByWithRelationInput
    updatedByUser?: UsersOrderByWithRelationInput
    reviews?: ReviewsOrderByRelationAggregateInput
  }

  export type ListingsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    title_userId?: ListingsTitleUserIdCompoundUniqueInput
    AND?: ListingsWhereInput | ListingsWhereInput[]
    OR?: ListingsWhereInput[]
    NOT?: ListingsWhereInput | ListingsWhereInput[]
    userId?: IntFilter<"Listings"> | number
    title?: StringFilter<"Listings"> | string
    description?: StringNullableFilter<"Listings"> | string | null
    price?: DecimalFilter<"Listings"> | Decimal | DecimalJsLike | number | string
    status?: EnumlistingstatusNullableFilter<"Listings"> | $Enums.listingstatus | null
    createdAt?: DateTimeNullableFilter<"Listings"> | Date | string | null
    createdBy?: IntNullableFilter<"Listings"> | number | null
    updatedAt?: DateTimeNullableFilter<"Listings"> | Date | string | null
    updatedBy?: IntNullableFilter<"Listings"> | number | null
    address?: StringNullableFilter<"Listings"> | string | null
    city?: StringNullableFilter<"Listings"> | string | null
    country?: StringNullableFilter<"Listings"> | string | null
    propertytype?: EnumpropertytypeNullableFilter<"Listings"> | $Enums.propertytype | null
    area?: DecimalNullableFilter<"Listings"> | Decimal | DecimalJsLike | number | string | null
    capacity?: IntNullableFilter<"Listings"> | number | null
    availabilities?: AvailabilityListRelationFilter
    bookings?: BookingsListRelationFilter
    images?: ListingImagesListRelationFilter
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    reviews?: ReviewsListRelationFilter
  }, "id" | "title_userId">

  export type ListingsOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    status?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    country?: SortOrderInput | SortOrder
    propertytype?: SortOrderInput | SortOrder
    area?: SortOrderInput | SortOrder
    capacity?: SortOrderInput | SortOrder
    _count?: ListingsCountOrderByAggregateInput
    _avg?: ListingsAvgOrderByAggregateInput
    _max?: ListingsMaxOrderByAggregateInput
    _min?: ListingsMinOrderByAggregateInput
    _sum?: ListingsSumOrderByAggregateInput
  }

  export type ListingsScalarWhereWithAggregatesInput = {
    AND?: ListingsScalarWhereWithAggregatesInput | ListingsScalarWhereWithAggregatesInput[]
    OR?: ListingsScalarWhereWithAggregatesInput[]
    NOT?: ListingsScalarWhereWithAggregatesInput | ListingsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Listings"> | number
    userId?: IntWithAggregatesFilter<"Listings"> | number
    title?: StringWithAggregatesFilter<"Listings"> | string
    description?: StringNullableWithAggregatesFilter<"Listings"> | string | null
    price?: DecimalWithAggregatesFilter<"Listings"> | Decimal | DecimalJsLike | number | string
    status?: EnumlistingstatusNullableWithAggregatesFilter<"Listings"> | $Enums.listingstatus | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Listings"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"Listings"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Listings"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"Listings"> | number | null
    address?: StringNullableWithAggregatesFilter<"Listings"> | string | null
    city?: StringNullableWithAggregatesFilter<"Listings"> | string | null
    country?: StringNullableWithAggregatesFilter<"Listings"> | string | null
    propertytype?: EnumpropertytypeNullableWithAggregatesFilter<"Listings"> | $Enums.propertytype | null
    area?: DecimalNullableWithAggregatesFilter<"Listings"> | Decimal | DecimalJsLike | number | string | null
    capacity?: IntNullableWithAggregatesFilter<"Listings"> | number | null
  }

  export type ReviewsWhereInput = {
    AND?: ReviewsWhereInput | ReviewsWhereInput[]
    OR?: ReviewsWhereInput[]
    NOT?: ReviewsWhereInput | ReviewsWhereInput[]
    id?: IntFilter<"Reviews"> | number
    content?: StringNullableFilter<"Reviews"> | string | null
    rating?: IntNullableFilter<"Reviews"> | number | null
    userId?: IntNullableFilter<"Reviews"> | number | null
    listingId?: IntNullableFilter<"Reviews"> | number | null
    createdAt?: DateTimeNullableFilter<"Reviews"> | Date | string | null
    createdBy?: IntNullableFilter<"Reviews"> | number | null
    updatedAt?: DateTimeNullableFilter<"Reviews"> | Date | string | null
    updatedBy?: IntNullableFilter<"Reviews"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    listing?: XOR<ListingsNullableScalarRelationFilter, ListingsWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    user?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
  }

  export type ReviewsOrderByWithRelationInput = {
    id?: SortOrder
    content?: SortOrderInput | SortOrder
    rating?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    listingId?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdByUser?: UsersOrderByWithRelationInput
    listing?: ListingsOrderByWithRelationInput
    updatedByUser?: UsersOrderByWithRelationInput
    user?: UsersOrderByWithRelationInput
  }

  export type ReviewsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ReviewsWhereInput | ReviewsWhereInput[]
    OR?: ReviewsWhereInput[]
    NOT?: ReviewsWhereInput | ReviewsWhereInput[]
    content?: StringNullableFilter<"Reviews"> | string | null
    rating?: IntNullableFilter<"Reviews"> | number | null
    userId?: IntNullableFilter<"Reviews"> | number | null
    listingId?: IntNullableFilter<"Reviews"> | number | null
    createdAt?: DateTimeNullableFilter<"Reviews"> | Date | string | null
    createdBy?: IntNullableFilter<"Reviews"> | number | null
    updatedAt?: DateTimeNullableFilter<"Reviews"> | Date | string | null
    updatedBy?: IntNullableFilter<"Reviews"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    listing?: XOR<ListingsNullableScalarRelationFilter, ListingsWhereInput> | null
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    user?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
  }, "id">

  export type ReviewsOrderByWithAggregationInput = {
    id?: SortOrder
    content?: SortOrderInput | SortOrder
    rating?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    listingId?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: ReviewsCountOrderByAggregateInput
    _avg?: ReviewsAvgOrderByAggregateInput
    _max?: ReviewsMaxOrderByAggregateInput
    _min?: ReviewsMinOrderByAggregateInput
    _sum?: ReviewsSumOrderByAggregateInput
  }

  export type ReviewsScalarWhereWithAggregatesInput = {
    AND?: ReviewsScalarWhereWithAggregatesInput | ReviewsScalarWhereWithAggregatesInput[]
    OR?: ReviewsScalarWhereWithAggregatesInput[]
    NOT?: ReviewsScalarWhereWithAggregatesInput | ReviewsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Reviews"> | number
    content?: StringNullableWithAggregatesFilter<"Reviews"> | string | null
    rating?: IntNullableWithAggregatesFilter<"Reviews"> | number | null
    userId?: IntNullableWithAggregatesFilter<"Reviews"> | number | null
    listingId?: IntNullableWithAggregatesFilter<"Reviews"> | number | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Reviews"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"Reviews"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Reviews"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"Reviews"> | number | null
  }

  export type UserRoleWhereInput = {
    AND?: UserRoleWhereInput | UserRoleWhereInput[]
    OR?: UserRoleWhereInput[]
    NOT?: UserRoleWhereInput | UserRoleWhereInput[]
    userId?: IntFilter<"UserRole"> | number
    roleId?: IntFilter<"UserRole"> | number
    dateCreation?: DateTimeNullableFilter<"UserRole"> | Date | string | null
    createdBy?: IntNullableFilter<"UserRole"> | number | null
    updatedAt?: DateTimeNullableFilter<"UserRole"> | Date | string | null
    updatedBy?: IntNullableFilter<"UserRole"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    role?: XOR<RolesScalarRelationFilter, RolesWhereInput>
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    user?: XOR<UsersScalarRelationFilter, UsersWhereInput>
  }

  export type UserRoleOrderByWithRelationInput = {
    userId?: SortOrder
    roleId?: SortOrder
    dateCreation?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdByUser?: UsersOrderByWithRelationInput
    role?: RolesOrderByWithRelationInput
    updatedByUser?: UsersOrderByWithRelationInput
    user?: UsersOrderByWithRelationInput
  }

  export type UserRoleWhereUniqueInput = Prisma.AtLeast<{
    userId_roleId?: UserRoleUserIdRoleIdCompoundUniqueInput
    AND?: UserRoleWhereInput | UserRoleWhereInput[]
    OR?: UserRoleWhereInput[]
    NOT?: UserRoleWhereInput | UserRoleWhereInput[]
    userId?: IntFilter<"UserRole"> | number
    roleId?: IntFilter<"UserRole"> | number
    dateCreation?: DateTimeNullableFilter<"UserRole"> | Date | string | null
    createdBy?: IntNullableFilter<"UserRole"> | number | null
    updatedAt?: DateTimeNullableFilter<"UserRole"> | Date | string | null
    updatedBy?: IntNullableFilter<"UserRole"> | number | null
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    role?: XOR<RolesScalarRelationFilter, RolesWhereInput>
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    user?: XOR<UsersScalarRelationFilter, UsersWhereInput>
  }, "userId_roleId">

  export type UserRoleOrderByWithAggregationInput = {
    userId?: SortOrder
    roleId?: SortOrder
    dateCreation?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: UserRoleCountOrderByAggregateInput
    _avg?: UserRoleAvgOrderByAggregateInput
    _max?: UserRoleMaxOrderByAggregateInput
    _min?: UserRoleMinOrderByAggregateInput
    _sum?: UserRoleSumOrderByAggregateInput
  }

  export type UserRoleScalarWhereWithAggregatesInput = {
    AND?: UserRoleScalarWhereWithAggregatesInput | UserRoleScalarWhereWithAggregatesInput[]
    OR?: UserRoleScalarWhereWithAggregatesInput[]
    NOT?: UserRoleScalarWhereWithAggregatesInput | UserRoleScalarWhereWithAggregatesInput[]
    userId?: IntWithAggregatesFilter<"UserRole"> | number
    roleId?: IntWithAggregatesFilter<"UserRole"> | number
    dateCreation?: DateTimeNullableWithAggregatesFilter<"UserRole"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"UserRole"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"UserRole"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"UserRole"> | number | null
  }

  export type UsersWhereInput = {
    AND?: UsersWhereInput | UsersWhereInput[]
    OR?: UsersWhereInput[]
    NOT?: UsersWhereInput | UsersWhereInput[]
    id?: IntFilter<"Users"> | number
    name?: StringFilter<"Users"> | string
    email?: StringFilter<"Users"> | string
    password?: StringFilter<"Users"> | string
    profilePicture?: StringNullableFilter<"Users"> | string | null
    createdAt?: DateTimeNullableFilter<"Users"> | Date | string | null
    createdBy?: IntNullableFilter<"Users"> | number | null
    updatedAt?: DateTimeNullableFilter<"Users"> | Date | string | null
    updatedBy?: IntNullableFilter<"Users"> | number | null
    createdBookings?: BookingsListRelationFilter
    updatedBookings?: BookingsListRelationFilter
    userBookings?: BookingsListRelationFilter
    createdListingImages?: ListingImagesListRelationFilter
    updatedListingImages?: ListingImagesListRelationFilter
    createdListings?: ListingsListRelationFilter
    updatedListings?: ListingsListRelationFilter
    createdReviews?: ReviewsListRelationFilter
    updatedReviews?: ReviewsListRelationFilter
    userReviews?: ReviewsListRelationFilter
    createdRoles?: RolesListRelationFilter
    updatedRoles?: RolesListRelationFilter
    createdUserRoles?: UserRoleListRelationFilter
    updatedUserRoles?: UserRoleListRelationFilter
    userRoles?: UserRoleListRelationFilter
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    createdUsers?: UsersListRelationFilter
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    updatedUsers?: UsersListRelationFilter
    refreshToken?: RefreshTokenListRelationFilter
    resetToken?: ResetTokenListRelationFilter
  }

  export type UsersOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    profilePicture?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    createdBookings?: BookingsOrderByRelationAggregateInput
    updatedBookings?: BookingsOrderByRelationAggregateInput
    userBookings?: BookingsOrderByRelationAggregateInput
    createdListingImages?: ListingImagesOrderByRelationAggregateInput
    updatedListingImages?: ListingImagesOrderByRelationAggregateInput
    createdListings?: ListingsOrderByRelationAggregateInput
    updatedListings?: ListingsOrderByRelationAggregateInput
    createdReviews?: ReviewsOrderByRelationAggregateInput
    updatedReviews?: ReviewsOrderByRelationAggregateInput
    userReviews?: ReviewsOrderByRelationAggregateInput
    createdRoles?: RolesOrderByRelationAggregateInput
    updatedRoles?: RolesOrderByRelationAggregateInput
    createdUserRoles?: UserRoleOrderByRelationAggregateInput
    updatedUserRoles?: UserRoleOrderByRelationAggregateInput
    userRoles?: UserRoleOrderByRelationAggregateInput
    createdByUser?: UsersOrderByWithRelationInput
    createdUsers?: UsersOrderByRelationAggregateInput
    updatedByUser?: UsersOrderByWithRelationInput
    updatedUsers?: UsersOrderByRelationAggregateInput
    refreshToken?: RefreshTokenOrderByRelationAggregateInput
    resetToken?: ResetTokenOrderByRelationAggregateInput
  }

  export type UsersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UsersWhereInput | UsersWhereInput[]
    OR?: UsersWhereInput[]
    NOT?: UsersWhereInput | UsersWhereInput[]
    name?: StringFilter<"Users"> | string
    password?: StringFilter<"Users"> | string
    profilePicture?: StringNullableFilter<"Users"> | string | null
    createdAt?: DateTimeNullableFilter<"Users"> | Date | string | null
    createdBy?: IntNullableFilter<"Users"> | number | null
    updatedAt?: DateTimeNullableFilter<"Users"> | Date | string | null
    updatedBy?: IntNullableFilter<"Users"> | number | null
    createdBookings?: BookingsListRelationFilter
    updatedBookings?: BookingsListRelationFilter
    userBookings?: BookingsListRelationFilter
    createdListingImages?: ListingImagesListRelationFilter
    updatedListingImages?: ListingImagesListRelationFilter
    createdListings?: ListingsListRelationFilter
    updatedListings?: ListingsListRelationFilter
    createdReviews?: ReviewsListRelationFilter
    updatedReviews?: ReviewsListRelationFilter
    userReviews?: ReviewsListRelationFilter
    createdRoles?: RolesListRelationFilter
    updatedRoles?: RolesListRelationFilter
    createdUserRoles?: UserRoleListRelationFilter
    updatedUserRoles?: UserRoleListRelationFilter
    userRoles?: UserRoleListRelationFilter
    createdByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    createdUsers?: UsersListRelationFilter
    updatedByUser?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    updatedUsers?: UsersListRelationFilter
    refreshToken?: RefreshTokenListRelationFilter
    resetToken?: ResetTokenListRelationFilter
  }, "id" | "email">

  export type UsersOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    profilePicture?: SortOrderInput | SortOrder
    createdAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: UsersCountOrderByAggregateInput
    _avg?: UsersAvgOrderByAggregateInput
    _max?: UsersMaxOrderByAggregateInput
    _min?: UsersMinOrderByAggregateInput
    _sum?: UsersSumOrderByAggregateInput
  }

  export type UsersScalarWhereWithAggregatesInput = {
    AND?: UsersScalarWhereWithAggregatesInput | UsersScalarWhereWithAggregatesInput[]
    OR?: UsersScalarWhereWithAggregatesInput[]
    NOT?: UsersScalarWhereWithAggregatesInput | UsersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Users"> | number
    name?: StringWithAggregatesFilter<"Users"> | string
    email?: StringWithAggregatesFilter<"Users"> | string
    password?: StringWithAggregatesFilter<"Users"> | string
    profilePicture?: StringNullableWithAggregatesFilter<"Users"> | string | null
    createdAt?: DateTimeNullableWithAggregatesFilter<"Users"> | Date | string | null
    createdBy?: IntNullableWithAggregatesFilter<"Users"> | number | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Users"> | Date | string | null
    updatedBy?: IntNullableWithAggregatesFilter<"Users"> | number | null
  }

  export type RefreshTokenWhereInput = {
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    id?: IntFilter<"RefreshToken"> | number
    token?: StringFilter<"RefreshToken"> | string
    userId?: IntFilter<"RefreshToken"> | number
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    user?: XOR<UsersScalarRelationFilter, UsersWhereInput>
  }

  export type RefreshTokenOrderByWithRelationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    user?: UsersOrderByWithRelationInput
  }

  export type RefreshTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    token?: string
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    userId?: IntFilter<"RefreshToken"> | number
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    user?: XOR<UsersScalarRelationFilter, UsersWhereInput>
  }, "id" | "token">

  export type RefreshTokenOrderByWithAggregationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    _count?: RefreshTokenCountOrderByAggregateInput
    _avg?: RefreshTokenAvgOrderByAggregateInput
    _max?: RefreshTokenMaxOrderByAggregateInput
    _min?: RefreshTokenMinOrderByAggregateInput
    _sum?: RefreshTokenSumOrderByAggregateInput
  }

  export type RefreshTokenScalarWhereWithAggregatesInput = {
    AND?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    OR?: RefreshTokenScalarWhereWithAggregatesInput[]
    NOT?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RefreshToken"> | number
    token?: StringWithAggregatesFilter<"RefreshToken"> | string
    userId?: IntWithAggregatesFilter<"RefreshToken"> | number
    createdAt?: DateTimeWithAggregatesFilter<"RefreshToken"> | Date | string
  }

  export type ResetTokenWhereInput = {
    AND?: ResetTokenWhereInput | ResetTokenWhereInput[]
    OR?: ResetTokenWhereInput[]
    NOT?: ResetTokenWhereInput | ResetTokenWhereInput[]
    id?: IntFilter<"ResetToken"> | number
    token?: StringFilter<"ResetToken"> | string
    userId?: IntFilter<"ResetToken"> | number
    createdAt?: DateTimeFilter<"ResetToken"> | Date | string
    user?: XOR<UsersScalarRelationFilter, UsersWhereInput>
  }

  export type ResetTokenOrderByWithRelationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    user?: UsersOrderByWithRelationInput
  }

  export type ResetTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    token?: string
    AND?: ResetTokenWhereInput | ResetTokenWhereInput[]
    OR?: ResetTokenWhereInput[]
    NOT?: ResetTokenWhereInput | ResetTokenWhereInput[]
    userId?: IntFilter<"ResetToken"> | number
    createdAt?: DateTimeFilter<"ResetToken"> | Date | string
    user?: XOR<UsersScalarRelationFilter, UsersWhereInput>
  }, "id" | "token">

  export type ResetTokenOrderByWithAggregationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    _count?: ResetTokenCountOrderByAggregateInput
    _avg?: ResetTokenAvgOrderByAggregateInput
    _max?: ResetTokenMaxOrderByAggregateInput
    _min?: ResetTokenMinOrderByAggregateInput
    _sum?: ResetTokenSumOrderByAggregateInput
  }

  export type ResetTokenScalarWhereWithAggregatesInput = {
    AND?: ResetTokenScalarWhereWithAggregatesInput | ResetTokenScalarWhereWithAggregatesInput[]
    OR?: ResetTokenScalarWhereWithAggregatesInput[]
    NOT?: ResetTokenScalarWhereWithAggregatesInput | ResetTokenScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ResetToken"> | number
    token?: StringWithAggregatesFilter<"ResetToken"> | string
    userId?: IntWithAggregatesFilter<"ResetToken"> | number
    createdAt?: DateTimeWithAggregatesFilter<"ResetToken"> | Date | string
  }

  export type RolesCreateInput = {
    name?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedRolesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedRolesInput
    userRoles?: UserRoleCreateNestedManyWithoutRoleInput
  }

  export type RolesUncheckedCreateInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RolesUpdateInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedRolesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedRolesNestedInput
    userRoles?: UserRoleUpdateManyWithoutRoleNestedInput
  }

  export type RolesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    userRoles?: UserRoleUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RolesCreateManyInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type RolesUpdateManyMutationInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RolesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AvailabilityCreateInput = {
    startDate: Date | string
    endDate: Date | string
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    listing: ListingsCreateNestedOneWithoutAvailabilitiesInput
  }

  export type AvailabilityUncheckedCreateInput = {
    id?: number
    listingId: number
    startDate: Date | string
    endDate: Date | string
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type AvailabilityUpdateInput = {
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    listing?: ListingsUpdateOneRequiredWithoutAvailabilitiesNestedInput
  }

  export type AvailabilityUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AvailabilityCreateManyInput = {
    id?: number
    listingId: number
    startDate: Date | string
    endDate: Date | string
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type AvailabilityUpdateManyMutationInput = {
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AvailabilityUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsCreateInput = {
    startDate?: Date | string | null
    endDate?: Date | string | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedBookingsInput
    listing?: ListingsCreateNestedOneWithoutBookingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedBookingsInput
    user?: UsersCreateNestedOneWithoutUserBookingsInput
  }

  export type BookingsUncheckedCreateInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsUpdateInput = {
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedBookingsNestedInput
    listing?: ListingsUpdateOneWithoutBookingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedBookingsNestedInput
    user?: UsersUpdateOneWithoutUserBookingsNestedInput
  }

  export type BookingsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsCreateManyInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsUpdateManyMutationInput = {
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BookingsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesCreateInput = {
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingImagesInput
    listing?: ListingsCreateNestedOneWithoutImagesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingImagesInput
  }

  export type ListingImagesUncheckedCreateInput = {
    id?: number
    listingId?: number | null
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesUpdateInput = {
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedListingImagesNestedInput
    listing?: ListingsUpdateOneWithoutImagesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingImagesNestedInput
  }

  export type ListingImagesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesCreateManyInput = {
    id?: number
    listingId?: number | null
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesUpdateManyMutationInput = {
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ListingImagesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingsCreateInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityCreateNestedManyWithoutListingInput
    bookings?: BookingsCreateNestedManyWithoutListingInput
    images?: ListingImagesCreateNestedManyWithoutListingInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingsInput
    reviews?: ReviewsCreateNestedManyWithoutListingInput
  }

  export type ListingsUncheckedCreateInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityUncheckedCreateNestedManyWithoutListingInput
    bookings?: BookingsUncheckedCreateNestedManyWithoutListingInput
    images?: ListingImagesUncheckedCreateNestedManyWithoutListingInput
    reviews?: ReviewsUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUpdateManyWithoutListingNestedInput
    bookings?: BookingsUpdateManyWithoutListingNestedInput
    images?: ListingImagesUpdateManyWithoutListingNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedListingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingsNestedInput
    reviews?: ReviewsUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUncheckedUpdateManyWithoutListingNestedInput
    bookings?: BookingsUncheckedUpdateManyWithoutListingNestedInput
    images?: ListingImagesUncheckedUpdateManyWithoutListingNestedInput
    reviews?: ReviewsUncheckedUpdateManyWithoutListingNestedInput
  }

  export type ListingsCreateManyInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
  }

  export type ListingsUpdateManyMutationInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsCreateInput = {
    content?: string | null
    rating?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedReviewsInput
    listing?: ListingsCreateNestedOneWithoutReviewsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedReviewsInput
    user?: UsersCreateNestedOneWithoutUserReviewsInput
  }

  export type ReviewsUncheckedCreateInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsUpdateInput = {
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedReviewsNestedInput
    listing?: ListingsUpdateOneWithoutReviewsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedReviewsNestedInput
    user?: UsersUpdateOneWithoutUserReviewsNestedInput
  }

  export type ReviewsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsCreateManyInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsUpdateManyMutationInput = {
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserRoleCreateInput = {
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedUserRolesInput
    role: RolesCreateNestedOneWithoutUserRolesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUserRolesInput
    user: UsersCreateNestedOneWithoutUserRolesInput
  }

  export type UserRoleUncheckedCreateInput = {
    userId: number
    roleId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleUpdateInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedUserRolesNestedInput
    role?: RolesUpdateOneRequiredWithoutUserRolesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUserRolesNestedInput
    user?: UsersUpdateOneRequiredWithoutUserRolesNestedInput
  }

  export type UserRoleUncheckedUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserRoleCreateManyInput = {
    userId: number
    roleId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleUpdateManyMutationInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserRoleUncheckedUpdateManyInput = {
    userId?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UsersCreateInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersCreateManyInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UsersUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UsersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RefreshTokenCreateInput = {
    token: string
    createdAt?: Date | string
    user: UsersCreateNestedOneWithoutRefreshTokenInput
  }

  export type RefreshTokenUncheckedCreateInput = {
    id?: number
    token: string
    userId: number
    createdAt?: Date | string
  }

  export type RefreshTokenUpdateInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UsersUpdateOneRequiredWithoutRefreshTokenNestedInput
  }

  export type RefreshTokenUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    userId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateManyInput = {
    id?: number
    token: string
    userId: number
    createdAt?: Date | string
  }

  export type RefreshTokenUpdateManyMutationInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    userId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResetTokenCreateInput = {
    token: string
    createdAt?: Date | string
    user: UsersCreateNestedOneWithoutResetTokenInput
  }

  export type ResetTokenUncheckedCreateInput = {
    id?: number
    token: string
    userId: number
    createdAt?: Date | string
  }

  export type ResetTokenUpdateInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UsersUpdateOneRequiredWithoutResetTokenNestedInput
  }

  export type ResetTokenUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    userId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResetTokenCreateManyInput = {
    id?: number
    token: string
    userId: number
    createdAt?: Date | string
  }

  export type ResetTokenUpdateManyMutationInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResetTokenUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    userId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type UsersNullableScalarRelationFilter = {
    is?: UsersWhereInput | null
    isNot?: UsersWhereInput | null
  }

  export type UserRoleListRelationFilter = {
    every?: UserRoleWhereInput
    some?: UserRoleWhereInput
    none?: UserRoleWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserRoleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RolesCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type RolesAvgOrderByAggregateInput = {
    id?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type RolesMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type RolesMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type RolesSumOrderByAggregateInput = {
    id?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ListingsScalarRelationFilter = {
    is?: ListingsWhereInput
    isNot?: ListingsWhereInput
  }

  export type AvailabilityCountOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type AvailabilityAvgOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type AvailabilityMaxOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type AvailabilityMinOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type AvailabilitySumOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumbookingstatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.bookingstatus | EnumbookingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumbookingstatusNullableFilter<$PrismaModel> | $Enums.bookingstatus | null
  }

  export type ListingsNullableScalarRelationFilter = {
    is?: ListingsWhereInput | null
    isNot?: ListingsWhereInput | null
  }

  export type BookingsCountOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    status?: SortOrder
    bookingDate?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type BookingsAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type BookingsMaxOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    status?: SortOrder
    bookingDate?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type BookingsMinOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    status?: SortOrder
    bookingDate?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type BookingsSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type EnumbookingstatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.bookingstatus | EnumbookingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumbookingstatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.bookingstatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumbookingstatusNullableFilter<$PrismaModel>
    _max?: NestedEnumbookingstatusNullableFilter<$PrismaModel>
  }

  export type ListingImagesCountOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    url?: SortOrder
    description?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type ListingImagesAvgOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    order?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ListingImagesMaxOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    url?: SortOrder
    description?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type ListingImagesMinOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    url?: SortOrder
    description?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type ListingImagesSumOrderByAggregateInput = {
    id?: SortOrder
    listingId?: SortOrder
    order?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type EnumlistingstatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.listingstatus | EnumlistingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumlistingstatusNullableFilter<$PrismaModel> | $Enums.listingstatus | null
  }

  export type EnumpropertytypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.propertytype | EnumpropertytypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumpropertytypeNullableFilter<$PrismaModel> | $Enums.propertytype | null
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type AvailabilityListRelationFilter = {
    every?: AvailabilityWhereInput
    some?: AvailabilityWhereInput
    none?: AvailabilityWhereInput
  }

  export type BookingsListRelationFilter = {
    every?: BookingsWhereInput
    some?: BookingsWhereInput
    none?: BookingsWhereInput
  }

  export type ListingImagesListRelationFilter = {
    every?: ListingImagesWhereInput
    some?: ListingImagesWhereInput
    none?: ListingImagesWhereInput
  }

  export type ReviewsListRelationFilter = {
    every?: ReviewsWhereInput
    some?: ReviewsWhereInput
    none?: ReviewsWhereInput
  }

  export type AvailabilityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BookingsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ListingImagesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReviewsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ListingsTitleUserIdCompoundUniqueInput = {
    title: string
    userId: number
  }

  export type ListingsCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    price?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
    address?: SortOrder
    city?: SortOrder
    country?: SortOrder
    propertytype?: SortOrder
    area?: SortOrder
    capacity?: SortOrder
  }

  export type ListingsAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    price?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    area?: SortOrder
    capacity?: SortOrder
  }

  export type ListingsMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    price?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
    address?: SortOrder
    city?: SortOrder
    country?: SortOrder
    propertytype?: SortOrder
    area?: SortOrder
    capacity?: SortOrder
  }

  export type ListingsMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    price?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
    address?: SortOrder
    city?: SortOrder
    country?: SortOrder
    propertytype?: SortOrder
    area?: SortOrder
    capacity?: SortOrder
  }

  export type ListingsSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    price?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    area?: SortOrder
    capacity?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type EnumlistingstatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.listingstatus | EnumlistingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumlistingstatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.listingstatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumlistingstatusNullableFilter<$PrismaModel>
    _max?: NestedEnumlistingstatusNullableFilter<$PrismaModel>
  }

  export type EnumpropertytypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.propertytype | EnumpropertytypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumpropertytypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.propertytype | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumpropertytypeNullableFilter<$PrismaModel>
    _max?: NestedEnumpropertytypeNullableFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type ReviewsCountOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    rating?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type ReviewsAvgOrderByAggregateInput = {
    id?: SortOrder
    rating?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ReviewsMaxOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    rating?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type ReviewsMinOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    rating?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type ReviewsSumOrderByAggregateInput = {
    id?: SortOrder
    rating?: SortOrder
    userId?: SortOrder
    listingId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type RolesScalarRelationFilter = {
    is?: RolesWhereInput
    isNot?: RolesWhereInput
  }

  export type UsersScalarRelationFilter = {
    is?: UsersWhereInput
    isNot?: UsersWhereInput
  }

  export type UserRoleUserIdRoleIdCompoundUniqueInput = {
    userId: number
    roleId: number
  }

  export type UserRoleCountOrderByAggregateInput = {
    userId?: SortOrder
    roleId?: SortOrder
    dateCreation?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type UserRoleAvgOrderByAggregateInput = {
    userId?: SortOrder
    roleId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type UserRoleMaxOrderByAggregateInput = {
    userId?: SortOrder
    roleId?: SortOrder
    dateCreation?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type UserRoleMinOrderByAggregateInput = {
    userId?: SortOrder
    roleId?: SortOrder
    dateCreation?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type UserRoleSumOrderByAggregateInput = {
    userId?: SortOrder
    roleId?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ListingsListRelationFilter = {
    every?: ListingsWhereInput
    some?: ListingsWhereInput
    none?: ListingsWhereInput
  }

  export type RolesListRelationFilter = {
    every?: RolesWhereInput
    some?: RolesWhereInput
    none?: RolesWhereInput
  }

  export type UsersListRelationFilter = {
    every?: UsersWhereInput
    some?: UsersWhereInput
    none?: UsersWhereInput
  }

  export type RefreshTokenListRelationFilter = {
    every?: RefreshTokenWhereInput
    some?: RefreshTokenWhereInput
    none?: RefreshTokenWhereInput
  }

  export type ResetTokenListRelationFilter = {
    every?: ResetTokenWhereInput
    some?: ResetTokenWhereInput
    none?: ResetTokenWhereInput
  }

  export type ListingsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RolesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RefreshTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResetTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsersCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    profilePicture?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type UsersAvgOrderByAggregateInput = {
    id?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type UsersMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    profilePicture?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type UsersMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    profilePicture?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type UsersSumOrderByAggregateInput = {
    id?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type RefreshTokenCountOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type RefreshTokenAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type RefreshTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type RefreshTokenMinOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type RefreshTokenSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type ResetTokenCountOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type ResetTokenAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type ResetTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type ResetTokenMinOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
  }

  export type ResetTokenSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type UsersCreateNestedOneWithoutCreatedRolesInput = {
    create?: XOR<UsersCreateWithoutCreatedRolesInput, UsersUncheckedCreateWithoutCreatedRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedRolesInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUpdatedRolesInput = {
    create?: XOR<UsersCreateWithoutUpdatedRolesInput, UsersUncheckedCreateWithoutUpdatedRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedRolesInput
    connect?: UsersWhereUniqueInput
  }

  export type UserRoleCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserRoleCreateWithoutRoleInput, UserRoleUncheckedCreateWithoutRoleInput> | UserRoleCreateWithoutRoleInput[] | UserRoleUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutRoleInput | UserRoleCreateOrConnectWithoutRoleInput[]
    createMany?: UserRoleCreateManyRoleInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UserRoleUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserRoleCreateWithoutRoleInput, UserRoleUncheckedCreateWithoutRoleInput> | UserRoleCreateWithoutRoleInput[] | UserRoleUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutRoleInput | UserRoleCreateOrConnectWithoutRoleInput[]
    createMany?: UserRoleCreateManyRoleInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UsersUpdateOneWithoutCreatedRolesNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedRolesInput, UsersUncheckedCreateWithoutCreatedRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedRolesInput
    upsert?: UsersUpsertWithoutCreatedRolesInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedRolesInput, UsersUpdateWithoutCreatedRolesInput>, UsersUncheckedUpdateWithoutCreatedRolesInput>
  }

  export type UsersUpdateOneWithoutUpdatedRolesNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedRolesInput, UsersUncheckedCreateWithoutUpdatedRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedRolesInput
    upsert?: UsersUpsertWithoutUpdatedRolesInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedRolesInput, UsersUpdateWithoutUpdatedRolesInput>, UsersUncheckedUpdateWithoutUpdatedRolesInput>
  }

  export type UserRoleUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserRoleCreateWithoutRoleInput, UserRoleUncheckedCreateWithoutRoleInput> | UserRoleCreateWithoutRoleInput[] | UserRoleUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutRoleInput | UserRoleCreateOrConnectWithoutRoleInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutRoleInput | UserRoleUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserRoleCreateManyRoleInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutRoleInput | UserRoleUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutRoleInput | UserRoleUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserRoleUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserRoleCreateWithoutRoleInput, UserRoleUncheckedCreateWithoutRoleInput> | UserRoleCreateWithoutRoleInput[] | UserRoleUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutRoleInput | UserRoleCreateOrConnectWithoutRoleInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutRoleInput | UserRoleUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserRoleCreateManyRoleInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutRoleInput | UserRoleUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutRoleInput | UserRoleUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type ListingsCreateNestedOneWithoutAvailabilitiesInput = {
    create?: XOR<ListingsCreateWithoutAvailabilitiesInput, ListingsUncheckedCreateWithoutAvailabilitiesInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutAvailabilitiesInput
    connect?: ListingsWhereUniqueInput
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ListingsUpdateOneRequiredWithoutAvailabilitiesNestedInput = {
    create?: XOR<ListingsCreateWithoutAvailabilitiesInput, ListingsUncheckedCreateWithoutAvailabilitiesInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutAvailabilitiesInput
    upsert?: ListingsUpsertWithoutAvailabilitiesInput
    connect?: ListingsWhereUniqueInput
    update?: XOR<XOR<ListingsUpdateToOneWithWhereWithoutAvailabilitiesInput, ListingsUpdateWithoutAvailabilitiesInput>, ListingsUncheckedUpdateWithoutAvailabilitiesInput>
  }

  export type UsersCreateNestedOneWithoutCreatedBookingsInput = {
    create?: XOR<UsersCreateWithoutCreatedBookingsInput, UsersUncheckedCreateWithoutCreatedBookingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedBookingsInput
    connect?: UsersWhereUniqueInput
  }

  export type ListingsCreateNestedOneWithoutBookingsInput = {
    create?: XOR<ListingsCreateWithoutBookingsInput, ListingsUncheckedCreateWithoutBookingsInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutBookingsInput
    connect?: ListingsWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUpdatedBookingsInput = {
    create?: XOR<UsersCreateWithoutUpdatedBookingsInput, UsersUncheckedCreateWithoutUpdatedBookingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedBookingsInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUserBookingsInput = {
    create?: XOR<UsersCreateWithoutUserBookingsInput, UsersUncheckedCreateWithoutUserBookingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUserBookingsInput
    connect?: UsersWhereUniqueInput
  }

  export type NullableEnumbookingstatusFieldUpdateOperationsInput = {
    set?: $Enums.bookingstatus | null
  }

  export type UsersUpdateOneWithoutCreatedBookingsNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedBookingsInput, UsersUncheckedCreateWithoutCreatedBookingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedBookingsInput
    upsert?: UsersUpsertWithoutCreatedBookingsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedBookingsInput, UsersUpdateWithoutCreatedBookingsInput>, UsersUncheckedUpdateWithoutCreatedBookingsInput>
  }

  export type ListingsUpdateOneWithoutBookingsNestedInput = {
    create?: XOR<ListingsCreateWithoutBookingsInput, ListingsUncheckedCreateWithoutBookingsInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutBookingsInput
    upsert?: ListingsUpsertWithoutBookingsInput
    disconnect?: ListingsWhereInput | boolean
    delete?: ListingsWhereInput | boolean
    connect?: ListingsWhereUniqueInput
    update?: XOR<XOR<ListingsUpdateToOneWithWhereWithoutBookingsInput, ListingsUpdateWithoutBookingsInput>, ListingsUncheckedUpdateWithoutBookingsInput>
  }

  export type UsersUpdateOneWithoutUpdatedBookingsNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedBookingsInput, UsersUncheckedCreateWithoutUpdatedBookingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedBookingsInput
    upsert?: UsersUpsertWithoutUpdatedBookingsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedBookingsInput, UsersUpdateWithoutUpdatedBookingsInput>, UsersUncheckedUpdateWithoutUpdatedBookingsInput>
  }

  export type UsersUpdateOneWithoutUserBookingsNestedInput = {
    create?: XOR<UsersCreateWithoutUserBookingsInput, UsersUncheckedCreateWithoutUserBookingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUserBookingsInput
    upsert?: UsersUpsertWithoutUserBookingsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUserBookingsInput, UsersUpdateWithoutUserBookingsInput>, UsersUncheckedUpdateWithoutUserBookingsInput>
  }

  export type UsersCreateNestedOneWithoutCreatedListingImagesInput = {
    create?: XOR<UsersCreateWithoutCreatedListingImagesInput, UsersUncheckedCreateWithoutCreatedListingImagesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedListingImagesInput
    connect?: UsersWhereUniqueInput
  }

  export type ListingsCreateNestedOneWithoutImagesInput = {
    create?: XOR<ListingsCreateWithoutImagesInput, ListingsUncheckedCreateWithoutImagesInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutImagesInput
    connect?: ListingsWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUpdatedListingImagesInput = {
    create?: XOR<UsersCreateWithoutUpdatedListingImagesInput, UsersUncheckedCreateWithoutUpdatedListingImagesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedListingImagesInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersUpdateOneWithoutCreatedListingImagesNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedListingImagesInput, UsersUncheckedCreateWithoutCreatedListingImagesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedListingImagesInput
    upsert?: UsersUpsertWithoutCreatedListingImagesInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedListingImagesInput, UsersUpdateWithoutCreatedListingImagesInput>, UsersUncheckedUpdateWithoutCreatedListingImagesInput>
  }

  export type ListingsUpdateOneWithoutImagesNestedInput = {
    create?: XOR<ListingsCreateWithoutImagesInput, ListingsUncheckedCreateWithoutImagesInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutImagesInput
    upsert?: ListingsUpsertWithoutImagesInput
    disconnect?: ListingsWhereInput | boolean
    delete?: ListingsWhereInput | boolean
    connect?: ListingsWhereUniqueInput
    update?: XOR<XOR<ListingsUpdateToOneWithWhereWithoutImagesInput, ListingsUpdateWithoutImagesInput>, ListingsUncheckedUpdateWithoutImagesInput>
  }

  export type UsersUpdateOneWithoutUpdatedListingImagesNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedListingImagesInput, UsersUncheckedCreateWithoutUpdatedListingImagesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedListingImagesInput
    upsert?: UsersUpsertWithoutUpdatedListingImagesInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedListingImagesInput, UsersUpdateWithoutUpdatedListingImagesInput>, UsersUncheckedUpdateWithoutUpdatedListingImagesInput>
  }

  export type AvailabilityCreateNestedManyWithoutListingInput = {
    create?: XOR<AvailabilityCreateWithoutListingInput, AvailabilityUncheckedCreateWithoutListingInput> | AvailabilityCreateWithoutListingInput[] | AvailabilityUncheckedCreateWithoutListingInput[]
    connectOrCreate?: AvailabilityCreateOrConnectWithoutListingInput | AvailabilityCreateOrConnectWithoutListingInput[]
    createMany?: AvailabilityCreateManyListingInputEnvelope
    connect?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
  }

  export type BookingsCreateNestedManyWithoutListingInput = {
    create?: XOR<BookingsCreateWithoutListingInput, BookingsUncheckedCreateWithoutListingInput> | BookingsCreateWithoutListingInput[] | BookingsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutListingInput | BookingsCreateOrConnectWithoutListingInput[]
    createMany?: BookingsCreateManyListingInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type ListingImagesCreateNestedManyWithoutListingInput = {
    create?: XOR<ListingImagesCreateWithoutListingInput, ListingImagesUncheckedCreateWithoutListingInput> | ListingImagesCreateWithoutListingInput[] | ListingImagesUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutListingInput | ListingImagesCreateOrConnectWithoutListingInput[]
    createMany?: ListingImagesCreateManyListingInputEnvelope
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
  }

  export type UsersCreateNestedOneWithoutCreatedListingsInput = {
    create?: XOR<UsersCreateWithoutCreatedListingsInput, UsersUncheckedCreateWithoutCreatedListingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedListingsInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUpdatedListingsInput = {
    create?: XOR<UsersCreateWithoutUpdatedListingsInput, UsersUncheckedCreateWithoutUpdatedListingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedListingsInput
    connect?: UsersWhereUniqueInput
  }

  export type ReviewsCreateNestedManyWithoutListingInput = {
    create?: XOR<ReviewsCreateWithoutListingInput, ReviewsUncheckedCreateWithoutListingInput> | ReviewsCreateWithoutListingInput[] | ReviewsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutListingInput | ReviewsCreateOrConnectWithoutListingInput[]
    createMany?: ReviewsCreateManyListingInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type AvailabilityUncheckedCreateNestedManyWithoutListingInput = {
    create?: XOR<AvailabilityCreateWithoutListingInput, AvailabilityUncheckedCreateWithoutListingInput> | AvailabilityCreateWithoutListingInput[] | AvailabilityUncheckedCreateWithoutListingInput[]
    connectOrCreate?: AvailabilityCreateOrConnectWithoutListingInput | AvailabilityCreateOrConnectWithoutListingInput[]
    createMany?: AvailabilityCreateManyListingInputEnvelope
    connect?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
  }

  export type BookingsUncheckedCreateNestedManyWithoutListingInput = {
    create?: XOR<BookingsCreateWithoutListingInput, BookingsUncheckedCreateWithoutListingInput> | BookingsCreateWithoutListingInput[] | BookingsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutListingInput | BookingsCreateOrConnectWithoutListingInput[]
    createMany?: BookingsCreateManyListingInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type ListingImagesUncheckedCreateNestedManyWithoutListingInput = {
    create?: XOR<ListingImagesCreateWithoutListingInput, ListingImagesUncheckedCreateWithoutListingInput> | ListingImagesCreateWithoutListingInput[] | ListingImagesUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutListingInput | ListingImagesCreateOrConnectWithoutListingInput[]
    createMany?: ListingImagesCreateManyListingInputEnvelope
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
  }

  export type ReviewsUncheckedCreateNestedManyWithoutListingInput = {
    create?: XOR<ReviewsCreateWithoutListingInput, ReviewsUncheckedCreateWithoutListingInput> | ReviewsCreateWithoutListingInput[] | ReviewsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutListingInput | ReviewsCreateOrConnectWithoutListingInput[]
    createMany?: ReviewsCreateManyListingInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableEnumlistingstatusFieldUpdateOperationsInput = {
    set?: $Enums.listingstatus | null
  }

  export type NullableEnumpropertytypeFieldUpdateOperationsInput = {
    set?: $Enums.propertytype | null
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type AvailabilityUpdateManyWithoutListingNestedInput = {
    create?: XOR<AvailabilityCreateWithoutListingInput, AvailabilityUncheckedCreateWithoutListingInput> | AvailabilityCreateWithoutListingInput[] | AvailabilityUncheckedCreateWithoutListingInput[]
    connectOrCreate?: AvailabilityCreateOrConnectWithoutListingInput | AvailabilityCreateOrConnectWithoutListingInput[]
    upsert?: AvailabilityUpsertWithWhereUniqueWithoutListingInput | AvailabilityUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: AvailabilityCreateManyListingInputEnvelope
    set?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    disconnect?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    delete?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    connect?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    update?: AvailabilityUpdateWithWhereUniqueWithoutListingInput | AvailabilityUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: AvailabilityUpdateManyWithWhereWithoutListingInput | AvailabilityUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: AvailabilityScalarWhereInput | AvailabilityScalarWhereInput[]
  }

  export type BookingsUpdateManyWithoutListingNestedInput = {
    create?: XOR<BookingsCreateWithoutListingInput, BookingsUncheckedCreateWithoutListingInput> | BookingsCreateWithoutListingInput[] | BookingsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutListingInput | BookingsCreateOrConnectWithoutListingInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutListingInput | BookingsUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: BookingsCreateManyListingInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutListingInput | BookingsUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutListingInput | BookingsUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type ListingImagesUpdateManyWithoutListingNestedInput = {
    create?: XOR<ListingImagesCreateWithoutListingInput, ListingImagesUncheckedCreateWithoutListingInput> | ListingImagesCreateWithoutListingInput[] | ListingImagesUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutListingInput | ListingImagesCreateOrConnectWithoutListingInput[]
    upsert?: ListingImagesUpsertWithWhereUniqueWithoutListingInput | ListingImagesUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: ListingImagesCreateManyListingInputEnvelope
    set?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    disconnect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    delete?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    update?: ListingImagesUpdateWithWhereUniqueWithoutListingInput | ListingImagesUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: ListingImagesUpdateManyWithWhereWithoutListingInput | ListingImagesUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
  }

  export type UsersUpdateOneWithoutCreatedListingsNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedListingsInput, UsersUncheckedCreateWithoutCreatedListingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedListingsInput
    upsert?: UsersUpsertWithoutCreatedListingsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedListingsInput, UsersUpdateWithoutCreatedListingsInput>, UsersUncheckedUpdateWithoutCreatedListingsInput>
  }

  export type UsersUpdateOneWithoutUpdatedListingsNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedListingsInput, UsersUncheckedCreateWithoutUpdatedListingsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedListingsInput
    upsert?: UsersUpsertWithoutUpdatedListingsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedListingsInput, UsersUpdateWithoutUpdatedListingsInput>, UsersUncheckedUpdateWithoutUpdatedListingsInput>
  }

  export type ReviewsUpdateManyWithoutListingNestedInput = {
    create?: XOR<ReviewsCreateWithoutListingInput, ReviewsUncheckedCreateWithoutListingInput> | ReviewsCreateWithoutListingInput[] | ReviewsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutListingInput | ReviewsCreateOrConnectWithoutListingInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutListingInput | ReviewsUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: ReviewsCreateManyListingInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutListingInput | ReviewsUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutListingInput | ReviewsUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type AvailabilityUncheckedUpdateManyWithoutListingNestedInput = {
    create?: XOR<AvailabilityCreateWithoutListingInput, AvailabilityUncheckedCreateWithoutListingInput> | AvailabilityCreateWithoutListingInput[] | AvailabilityUncheckedCreateWithoutListingInput[]
    connectOrCreate?: AvailabilityCreateOrConnectWithoutListingInput | AvailabilityCreateOrConnectWithoutListingInput[]
    upsert?: AvailabilityUpsertWithWhereUniqueWithoutListingInput | AvailabilityUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: AvailabilityCreateManyListingInputEnvelope
    set?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    disconnect?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    delete?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    connect?: AvailabilityWhereUniqueInput | AvailabilityWhereUniqueInput[]
    update?: AvailabilityUpdateWithWhereUniqueWithoutListingInput | AvailabilityUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: AvailabilityUpdateManyWithWhereWithoutListingInput | AvailabilityUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: AvailabilityScalarWhereInput | AvailabilityScalarWhereInput[]
  }

  export type BookingsUncheckedUpdateManyWithoutListingNestedInput = {
    create?: XOR<BookingsCreateWithoutListingInput, BookingsUncheckedCreateWithoutListingInput> | BookingsCreateWithoutListingInput[] | BookingsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutListingInput | BookingsCreateOrConnectWithoutListingInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutListingInput | BookingsUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: BookingsCreateManyListingInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutListingInput | BookingsUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutListingInput | BookingsUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type ListingImagesUncheckedUpdateManyWithoutListingNestedInput = {
    create?: XOR<ListingImagesCreateWithoutListingInput, ListingImagesUncheckedCreateWithoutListingInput> | ListingImagesCreateWithoutListingInput[] | ListingImagesUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutListingInput | ListingImagesCreateOrConnectWithoutListingInput[]
    upsert?: ListingImagesUpsertWithWhereUniqueWithoutListingInput | ListingImagesUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: ListingImagesCreateManyListingInputEnvelope
    set?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    disconnect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    delete?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    update?: ListingImagesUpdateWithWhereUniqueWithoutListingInput | ListingImagesUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: ListingImagesUpdateManyWithWhereWithoutListingInput | ListingImagesUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
  }

  export type ReviewsUncheckedUpdateManyWithoutListingNestedInput = {
    create?: XOR<ReviewsCreateWithoutListingInput, ReviewsUncheckedCreateWithoutListingInput> | ReviewsCreateWithoutListingInput[] | ReviewsUncheckedCreateWithoutListingInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutListingInput | ReviewsCreateOrConnectWithoutListingInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutListingInput | ReviewsUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: ReviewsCreateManyListingInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutListingInput | ReviewsUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutListingInput | ReviewsUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type UsersCreateNestedOneWithoutCreatedReviewsInput = {
    create?: XOR<UsersCreateWithoutCreatedReviewsInput, UsersUncheckedCreateWithoutCreatedReviewsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedReviewsInput
    connect?: UsersWhereUniqueInput
  }

  export type ListingsCreateNestedOneWithoutReviewsInput = {
    create?: XOR<ListingsCreateWithoutReviewsInput, ListingsUncheckedCreateWithoutReviewsInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutReviewsInput
    connect?: ListingsWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUpdatedReviewsInput = {
    create?: XOR<UsersCreateWithoutUpdatedReviewsInput, UsersUncheckedCreateWithoutUpdatedReviewsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedReviewsInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUserReviewsInput = {
    create?: XOR<UsersCreateWithoutUserReviewsInput, UsersUncheckedCreateWithoutUserReviewsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUserReviewsInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersUpdateOneWithoutCreatedReviewsNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedReviewsInput, UsersUncheckedCreateWithoutCreatedReviewsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedReviewsInput
    upsert?: UsersUpsertWithoutCreatedReviewsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedReviewsInput, UsersUpdateWithoutCreatedReviewsInput>, UsersUncheckedUpdateWithoutCreatedReviewsInput>
  }

  export type ListingsUpdateOneWithoutReviewsNestedInput = {
    create?: XOR<ListingsCreateWithoutReviewsInput, ListingsUncheckedCreateWithoutReviewsInput>
    connectOrCreate?: ListingsCreateOrConnectWithoutReviewsInput
    upsert?: ListingsUpsertWithoutReviewsInput
    disconnect?: ListingsWhereInput | boolean
    delete?: ListingsWhereInput | boolean
    connect?: ListingsWhereUniqueInput
    update?: XOR<XOR<ListingsUpdateToOneWithWhereWithoutReviewsInput, ListingsUpdateWithoutReviewsInput>, ListingsUncheckedUpdateWithoutReviewsInput>
  }

  export type UsersUpdateOneWithoutUpdatedReviewsNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedReviewsInput, UsersUncheckedCreateWithoutUpdatedReviewsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedReviewsInput
    upsert?: UsersUpsertWithoutUpdatedReviewsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedReviewsInput, UsersUpdateWithoutUpdatedReviewsInput>, UsersUncheckedUpdateWithoutUpdatedReviewsInput>
  }

  export type UsersUpdateOneWithoutUserReviewsNestedInput = {
    create?: XOR<UsersCreateWithoutUserReviewsInput, UsersUncheckedCreateWithoutUserReviewsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUserReviewsInput
    upsert?: UsersUpsertWithoutUserReviewsInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUserReviewsInput, UsersUpdateWithoutUserReviewsInput>, UsersUncheckedUpdateWithoutUserReviewsInput>
  }

  export type UsersCreateNestedOneWithoutCreatedUserRolesInput = {
    create?: XOR<UsersCreateWithoutCreatedUserRolesInput, UsersUncheckedCreateWithoutCreatedUserRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedUserRolesInput
    connect?: UsersWhereUniqueInput
  }

  export type RolesCreateNestedOneWithoutUserRolesInput = {
    create?: XOR<RolesCreateWithoutUserRolesInput, RolesUncheckedCreateWithoutUserRolesInput>
    connectOrCreate?: RolesCreateOrConnectWithoutUserRolesInput
    connect?: RolesWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUpdatedUserRolesInput = {
    create?: XOR<UsersCreateWithoutUpdatedUserRolesInput, UsersUncheckedCreateWithoutUpdatedUserRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedUserRolesInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedOneWithoutUserRolesInput = {
    create?: XOR<UsersCreateWithoutUserRolesInput, UsersUncheckedCreateWithoutUserRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUserRolesInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersUpdateOneWithoutCreatedUserRolesNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedUserRolesInput, UsersUncheckedCreateWithoutCreatedUserRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedUserRolesInput
    upsert?: UsersUpsertWithoutCreatedUserRolesInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedUserRolesInput, UsersUpdateWithoutCreatedUserRolesInput>, UsersUncheckedUpdateWithoutCreatedUserRolesInput>
  }

  export type RolesUpdateOneRequiredWithoutUserRolesNestedInput = {
    create?: XOR<RolesCreateWithoutUserRolesInput, RolesUncheckedCreateWithoutUserRolesInput>
    connectOrCreate?: RolesCreateOrConnectWithoutUserRolesInput
    upsert?: RolesUpsertWithoutUserRolesInput
    connect?: RolesWhereUniqueInput
    update?: XOR<XOR<RolesUpdateToOneWithWhereWithoutUserRolesInput, RolesUpdateWithoutUserRolesInput>, RolesUncheckedUpdateWithoutUserRolesInput>
  }

  export type UsersUpdateOneWithoutUpdatedUserRolesNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedUserRolesInput, UsersUncheckedCreateWithoutUpdatedUserRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedUserRolesInput
    upsert?: UsersUpsertWithoutUpdatedUserRolesInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedUserRolesInput, UsersUpdateWithoutUpdatedUserRolesInput>, UsersUncheckedUpdateWithoutUpdatedUserRolesInput>
  }

  export type UsersUpdateOneRequiredWithoutUserRolesNestedInput = {
    create?: XOR<UsersCreateWithoutUserRolesInput, UsersUncheckedCreateWithoutUserRolesInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUserRolesInput
    upsert?: UsersUpsertWithoutUserRolesInput
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUserRolesInput, UsersUpdateWithoutUserRolesInput>, UsersUncheckedUpdateWithoutUserRolesInput>
  }

  export type BookingsCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<BookingsCreateWithoutCreatedByUserInput, BookingsUncheckedCreateWithoutCreatedByUserInput> | BookingsCreateWithoutCreatedByUserInput[] | BookingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutCreatedByUserInput | BookingsCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: BookingsCreateManyCreatedByUserInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type BookingsCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<BookingsCreateWithoutUpdatedByUserInput, BookingsUncheckedCreateWithoutUpdatedByUserInput> | BookingsCreateWithoutUpdatedByUserInput[] | BookingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUpdatedByUserInput | BookingsCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: BookingsCreateManyUpdatedByUserInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type BookingsCreateNestedManyWithoutUserInput = {
    create?: XOR<BookingsCreateWithoutUserInput, BookingsUncheckedCreateWithoutUserInput> | BookingsCreateWithoutUserInput[] | BookingsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUserInput | BookingsCreateOrConnectWithoutUserInput[]
    createMany?: BookingsCreateManyUserInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type ListingImagesCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<ListingImagesCreateWithoutCreatedByUserInput, ListingImagesUncheckedCreateWithoutCreatedByUserInput> | ListingImagesCreateWithoutCreatedByUserInput[] | ListingImagesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutCreatedByUserInput | ListingImagesCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: ListingImagesCreateManyCreatedByUserInputEnvelope
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
  }

  export type ListingImagesCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<ListingImagesCreateWithoutUpdatedByUserInput, ListingImagesUncheckedCreateWithoutUpdatedByUserInput> | ListingImagesCreateWithoutUpdatedByUserInput[] | ListingImagesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutUpdatedByUserInput | ListingImagesCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: ListingImagesCreateManyUpdatedByUserInputEnvelope
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
  }

  export type ListingsCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<ListingsCreateWithoutCreatedByUserInput, ListingsUncheckedCreateWithoutCreatedByUserInput> | ListingsCreateWithoutCreatedByUserInput[] | ListingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutCreatedByUserInput | ListingsCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: ListingsCreateManyCreatedByUserInputEnvelope
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
  }

  export type ListingsCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<ListingsCreateWithoutUpdatedByUserInput, ListingsUncheckedCreateWithoutUpdatedByUserInput> | ListingsCreateWithoutUpdatedByUserInput[] | ListingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutUpdatedByUserInput | ListingsCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: ListingsCreateManyUpdatedByUserInputEnvelope
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
  }

  export type ReviewsCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<ReviewsCreateWithoutCreatedByUserInput, ReviewsUncheckedCreateWithoutCreatedByUserInput> | ReviewsCreateWithoutCreatedByUserInput[] | ReviewsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutCreatedByUserInput | ReviewsCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: ReviewsCreateManyCreatedByUserInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type ReviewsCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<ReviewsCreateWithoutUpdatedByUserInput, ReviewsUncheckedCreateWithoutUpdatedByUserInput> | ReviewsCreateWithoutUpdatedByUserInput[] | ReviewsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUpdatedByUserInput | ReviewsCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: ReviewsCreateManyUpdatedByUserInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type ReviewsCreateNestedManyWithoutUserInput = {
    create?: XOR<ReviewsCreateWithoutUserInput, ReviewsUncheckedCreateWithoutUserInput> | ReviewsCreateWithoutUserInput[] | ReviewsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUserInput | ReviewsCreateOrConnectWithoutUserInput[]
    createMany?: ReviewsCreateManyUserInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type RolesCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<RolesCreateWithoutCreatedByUserInput, RolesUncheckedCreateWithoutCreatedByUserInput> | RolesCreateWithoutCreatedByUserInput[] | RolesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutCreatedByUserInput | RolesCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: RolesCreateManyCreatedByUserInputEnvelope
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
  }

  export type RolesCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<RolesCreateWithoutUpdatedByUserInput, RolesUncheckedCreateWithoutUpdatedByUserInput> | RolesCreateWithoutUpdatedByUserInput[] | RolesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutUpdatedByUserInput | RolesCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: RolesCreateManyUpdatedByUserInputEnvelope
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
  }

  export type UserRoleCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<UserRoleCreateWithoutCreatedByUserInput, UserRoleUncheckedCreateWithoutCreatedByUserInput> | UserRoleCreateWithoutCreatedByUserInput[] | UserRoleUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutCreatedByUserInput | UserRoleCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: UserRoleCreateManyCreatedByUserInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UserRoleCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<UserRoleCreateWithoutUpdatedByUserInput, UserRoleUncheckedCreateWithoutUpdatedByUserInput> | UserRoleCreateWithoutUpdatedByUserInput[] | UserRoleUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUpdatedByUserInput | UserRoleCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: UserRoleCreateManyUpdatedByUserInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UserRoleCreateNestedManyWithoutUserInput = {
    create?: XOR<UserRoleCreateWithoutUserInput, UserRoleUncheckedCreateWithoutUserInput> | UserRoleCreateWithoutUserInput[] | UserRoleUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUserInput | UserRoleCreateOrConnectWithoutUserInput[]
    createMany?: UserRoleCreateManyUserInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UsersCreateNestedOneWithoutCreatedUsersInput = {
    create?: XOR<UsersCreateWithoutCreatedUsersInput, UsersUncheckedCreateWithoutCreatedUsersInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedUsersInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<UsersCreateWithoutCreatedByUserInput, UsersUncheckedCreateWithoutCreatedByUserInput> | UsersCreateWithoutCreatedByUserInput[] | UsersUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedByUserInput | UsersCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: UsersCreateManyCreatedByUserInputEnvelope
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
  }

  export type UsersCreateNestedOneWithoutUpdatedUsersInput = {
    create?: XOR<UsersCreateWithoutUpdatedUsersInput, UsersUncheckedCreateWithoutUpdatedUsersInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedUsersInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<UsersCreateWithoutUpdatedByUserInput, UsersUncheckedCreateWithoutUpdatedByUserInput> | UsersCreateWithoutUpdatedByUserInput[] | UsersUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedByUserInput | UsersCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: UsersCreateManyUpdatedByUserInputEnvelope
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
  }

  export type RefreshTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type ResetTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<ResetTokenCreateWithoutUserInput, ResetTokenUncheckedCreateWithoutUserInput> | ResetTokenCreateWithoutUserInput[] | ResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResetTokenCreateOrConnectWithoutUserInput | ResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: ResetTokenCreateManyUserInputEnvelope
    connect?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
  }

  export type BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<BookingsCreateWithoutCreatedByUserInput, BookingsUncheckedCreateWithoutCreatedByUserInput> | BookingsCreateWithoutCreatedByUserInput[] | BookingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutCreatedByUserInput | BookingsCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: BookingsCreateManyCreatedByUserInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<BookingsCreateWithoutUpdatedByUserInput, BookingsUncheckedCreateWithoutUpdatedByUserInput> | BookingsCreateWithoutUpdatedByUserInput[] | BookingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUpdatedByUserInput | BookingsCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: BookingsCreateManyUpdatedByUserInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type BookingsUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<BookingsCreateWithoutUserInput, BookingsUncheckedCreateWithoutUserInput> | BookingsCreateWithoutUserInput[] | BookingsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUserInput | BookingsCreateOrConnectWithoutUserInput[]
    createMany?: BookingsCreateManyUserInputEnvelope
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
  }

  export type ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<ListingImagesCreateWithoutCreatedByUserInput, ListingImagesUncheckedCreateWithoutCreatedByUserInput> | ListingImagesCreateWithoutCreatedByUserInput[] | ListingImagesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutCreatedByUserInput | ListingImagesCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: ListingImagesCreateManyCreatedByUserInputEnvelope
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
  }

  export type ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<ListingImagesCreateWithoutUpdatedByUserInput, ListingImagesUncheckedCreateWithoutUpdatedByUserInput> | ListingImagesCreateWithoutUpdatedByUserInput[] | ListingImagesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutUpdatedByUserInput | ListingImagesCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: ListingImagesCreateManyUpdatedByUserInputEnvelope
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
  }

  export type ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<ListingsCreateWithoutCreatedByUserInput, ListingsUncheckedCreateWithoutCreatedByUserInput> | ListingsCreateWithoutCreatedByUserInput[] | ListingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutCreatedByUserInput | ListingsCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: ListingsCreateManyCreatedByUserInputEnvelope
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
  }

  export type ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<ListingsCreateWithoutUpdatedByUserInput, ListingsUncheckedCreateWithoutUpdatedByUserInput> | ListingsCreateWithoutUpdatedByUserInput[] | ListingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutUpdatedByUserInput | ListingsCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: ListingsCreateManyUpdatedByUserInputEnvelope
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
  }

  export type ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<ReviewsCreateWithoutCreatedByUserInput, ReviewsUncheckedCreateWithoutCreatedByUserInput> | ReviewsCreateWithoutCreatedByUserInput[] | ReviewsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutCreatedByUserInput | ReviewsCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: ReviewsCreateManyCreatedByUserInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<ReviewsCreateWithoutUpdatedByUserInput, ReviewsUncheckedCreateWithoutUpdatedByUserInput> | ReviewsCreateWithoutUpdatedByUserInput[] | ReviewsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUpdatedByUserInput | ReviewsCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: ReviewsCreateManyUpdatedByUserInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type ReviewsUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ReviewsCreateWithoutUserInput, ReviewsUncheckedCreateWithoutUserInput> | ReviewsCreateWithoutUserInput[] | ReviewsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUserInput | ReviewsCreateOrConnectWithoutUserInput[]
    createMany?: ReviewsCreateManyUserInputEnvelope
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
  }

  export type RolesUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<RolesCreateWithoutCreatedByUserInput, RolesUncheckedCreateWithoutCreatedByUserInput> | RolesCreateWithoutCreatedByUserInput[] | RolesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutCreatedByUserInput | RolesCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: RolesCreateManyCreatedByUserInputEnvelope
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
  }

  export type RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<RolesCreateWithoutUpdatedByUserInput, RolesUncheckedCreateWithoutUpdatedByUserInput> | RolesCreateWithoutUpdatedByUserInput[] | RolesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutUpdatedByUserInput | RolesCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: RolesCreateManyUpdatedByUserInputEnvelope
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
  }

  export type UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<UserRoleCreateWithoutCreatedByUserInput, UserRoleUncheckedCreateWithoutCreatedByUserInput> | UserRoleCreateWithoutCreatedByUserInput[] | UserRoleUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutCreatedByUserInput | UserRoleCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: UserRoleCreateManyCreatedByUserInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<UserRoleCreateWithoutUpdatedByUserInput, UserRoleUncheckedCreateWithoutUpdatedByUserInput> | UserRoleCreateWithoutUpdatedByUserInput[] | UserRoleUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUpdatedByUserInput | UserRoleCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: UserRoleCreateManyUpdatedByUserInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UserRoleUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<UserRoleCreateWithoutUserInput, UserRoleUncheckedCreateWithoutUserInput> | UserRoleCreateWithoutUserInput[] | UserRoleUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUserInput | UserRoleCreateOrConnectWithoutUserInput[]
    createMany?: UserRoleCreateManyUserInputEnvelope
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
  }

  export type UsersUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: XOR<UsersCreateWithoutCreatedByUserInput, UsersUncheckedCreateWithoutCreatedByUserInput> | UsersCreateWithoutCreatedByUserInput[] | UsersUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedByUserInput | UsersCreateOrConnectWithoutCreatedByUserInput[]
    createMany?: UsersCreateManyCreatedByUserInputEnvelope
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
  }

  export type UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput = {
    create?: XOR<UsersCreateWithoutUpdatedByUserInput, UsersUncheckedCreateWithoutUpdatedByUserInput> | UsersCreateWithoutUpdatedByUserInput[] | UsersUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedByUserInput | UsersCreateOrConnectWithoutUpdatedByUserInput[]
    createMany?: UsersCreateManyUpdatedByUserInputEnvelope
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
  }

  export type RefreshTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type ResetTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ResetTokenCreateWithoutUserInput, ResetTokenUncheckedCreateWithoutUserInput> | ResetTokenCreateWithoutUserInput[] | ResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResetTokenCreateOrConnectWithoutUserInput | ResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: ResetTokenCreateManyUserInputEnvelope
    connect?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
  }

  export type BookingsUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<BookingsCreateWithoutCreatedByUserInput, BookingsUncheckedCreateWithoutCreatedByUserInput> | BookingsCreateWithoutCreatedByUserInput[] | BookingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutCreatedByUserInput | BookingsCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutCreatedByUserInput | BookingsUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: BookingsCreateManyCreatedByUserInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutCreatedByUserInput | BookingsUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutCreatedByUserInput | BookingsUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type BookingsUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<BookingsCreateWithoutUpdatedByUserInput, BookingsUncheckedCreateWithoutUpdatedByUserInput> | BookingsCreateWithoutUpdatedByUserInput[] | BookingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUpdatedByUserInput | BookingsCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutUpdatedByUserInput | BookingsUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: BookingsCreateManyUpdatedByUserInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutUpdatedByUserInput | BookingsUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutUpdatedByUserInput | BookingsUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type BookingsUpdateManyWithoutUserNestedInput = {
    create?: XOR<BookingsCreateWithoutUserInput, BookingsUncheckedCreateWithoutUserInput> | BookingsCreateWithoutUserInput[] | BookingsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUserInput | BookingsCreateOrConnectWithoutUserInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutUserInput | BookingsUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: BookingsCreateManyUserInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutUserInput | BookingsUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutUserInput | BookingsUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type ListingImagesUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<ListingImagesCreateWithoutCreatedByUserInput, ListingImagesUncheckedCreateWithoutCreatedByUserInput> | ListingImagesCreateWithoutCreatedByUserInput[] | ListingImagesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutCreatedByUserInput | ListingImagesCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: ListingImagesUpsertWithWhereUniqueWithoutCreatedByUserInput | ListingImagesUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: ListingImagesCreateManyCreatedByUserInputEnvelope
    set?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    disconnect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    delete?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    update?: ListingImagesUpdateWithWhereUniqueWithoutCreatedByUserInput | ListingImagesUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: ListingImagesUpdateManyWithWhereWithoutCreatedByUserInput | ListingImagesUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
  }

  export type ListingImagesUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<ListingImagesCreateWithoutUpdatedByUserInput, ListingImagesUncheckedCreateWithoutUpdatedByUserInput> | ListingImagesCreateWithoutUpdatedByUserInput[] | ListingImagesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutUpdatedByUserInput | ListingImagesCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: ListingImagesUpsertWithWhereUniqueWithoutUpdatedByUserInput | ListingImagesUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: ListingImagesCreateManyUpdatedByUserInputEnvelope
    set?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    disconnect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    delete?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    update?: ListingImagesUpdateWithWhereUniqueWithoutUpdatedByUserInput | ListingImagesUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: ListingImagesUpdateManyWithWhereWithoutUpdatedByUserInput | ListingImagesUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
  }

  export type ListingsUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<ListingsCreateWithoutCreatedByUserInput, ListingsUncheckedCreateWithoutCreatedByUserInput> | ListingsCreateWithoutCreatedByUserInput[] | ListingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutCreatedByUserInput | ListingsCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: ListingsUpsertWithWhereUniqueWithoutCreatedByUserInput | ListingsUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: ListingsCreateManyCreatedByUserInputEnvelope
    set?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    disconnect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    delete?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    update?: ListingsUpdateWithWhereUniqueWithoutCreatedByUserInput | ListingsUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: ListingsUpdateManyWithWhereWithoutCreatedByUserInput | ListingsUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: ListingsScalarWhereInput | ListingsScalarWhereInput[]
  }

  export type ListingsUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<ListingsCreateWithoutUpdatedByUserInput, ListingsUncheckedCreateWithoutUpdatedByUserInput> | ListingsCreateWithoutUpdatedByUserInput[] | ListingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutUpdatedByUserInput | ListingsCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: ListingsUpsertWithWhereUniqueWithoutUpdatedByUserInput | ListingsUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: ListingsCreateManyUpdatedByUserInputEnvelope
    set?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    disconnect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    delete?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    update?: ListingsUpdateWithWhereUniqueWithoutUpdatedByUserInput | ListingsUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: ListingsUpdateManyWithWhereWithoutUpdatedByUserInput | ListingsUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: ListingsScalarWhereInput | ListingsScalarWhereInput[]
  }

  export type ReviewsUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<ReviewsCreateWithoutCreatedByUserInput, ReviewsUncheckedCreateWithoutCreatedByUserInput> | ReviewsCreateWithoutCreatedByUserInput[] | ReviewsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutCreatedByUserInput | ReviewsCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutCreatedByUserInput | ReviewsUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: ReviewsCreateManyCreatedByUserInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutCreatedByUserInput | ReviewsUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutCreatedByUserInput | ReviewsUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type ReviewsUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<ReviewsCreateWithoutUpdatedByUserInput, ReviewsUncheckedCreateWithoutUpdatedByUserInput> | ReviewsCreateWithoutUpdatedByUserInput[] | ReviewsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUpdatedByUserInput | ReviewsCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutUpdatedByUserInput | ReviewsUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: ReviewsCreateManyUpdatedByUserInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutUpdatedByUserInput | ReviewsUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutUpdatedByUserInput | ReviewsUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type ReviewsUpdateManyWithoutUserNestedInput = {
    create?: XOR<ReviewsCreateWithoutUserInput, ReviewsUncheckedCreateWithoutUserInput> | ReviewsCreateWithoutUserInput[] | ReviewsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUserInput | ReviewsCreateOrConnectWithoutUserInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutUserInput | ReviewsUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ReviewsCreateManyUserInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutUserInput | ReviewsUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutUserInput | ReviewsUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type RolesUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<RolesCreateWithoutCreatedByUserInput, RolesUncheckedCreateWithoutCreatedByUserInput> | RolesCreateWithoutCreatedByUserInput[] | RolesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutCreatedByUserInput | RolesCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: RolesUpsertWithWhereUniqueWithoutCreatedByUserInput | RolesUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: RolesCreateManyCreatedByUserInputEnvelope
    set?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    disconnect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    delete?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    update?: RolesUpdateWithWhereUniqueWithoutCreatedByUserInput | RolesUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: RolesUpdateManyWithWhereWithoutCreatedByUserInput | RolesUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: RolesScalarWhereInput | RolesScalarWhereInput[]
  }

  export type RolesUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<RolesCreateWithoutUpdatedByUserInput, RolesUncheckedCreateWithoutUpdatedByUserInput> | RolesCreateWithoutUpdatedByUserInput[] | RolesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutUpdatedByUserInput | RolesCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: RolesUpsertWithWhereUniqueWithoutUpdatedByUserInput | RolesUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: RolesCreateManyUpdatedByUserInputEnvelope
    set?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    disconnect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    delete?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    update?: RolesUpdateWithWhereUniqueWithoutUpdatedByUserInput | RolesUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: RolesUpdateManyWithWhereWithoutUpdatedByUserInput | RolesUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: RolesScalarWhereInput | RolesScalarWhereInput[]
  }

  export type UserRoleUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<UserRoleCreateWithoutCreatedByUserInput, UserRoleUncheckedCreateWithoutCreatedByUserInput> | UserRoleCreateWithoutCreatedByUserInput[] | UserRoleUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutCreatedByUserInput | UserRoleCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutCreatedByUserInput | UserRoleUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: UserRoleCreateManyCreatedByUserInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutCreatedByUserInput | UserRoleUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutCreatedByUserInput | UserRoleUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type UserRoleUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<UserRoleCreateWithoutUpdatedByUserInput, UserRoleUncheckedCreateWithoutUpdatedByUserInput> | UserRoleCreateWithoutUpdatedByUserInput[] | UserRoleUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUpdatedByUserInput | UserRoleCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutUpdatedByUserInput | UserRoleUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: UserRoleCreateManyUpdatedByUserInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutUpdatedByUserInput | UserRoleUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutUpdatedByUserInput | UserRoleUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type UserRoleUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserRoleCreateWithoutUserInput, UserRoleUncheckedCreateWithoutUserInput> | UserRoleCreateWithoutUserInput[] | UserRoleUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUserInput | UserRoleCreateOrConnectWithoutUserInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutUserInput | UserRoleUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserRoleCreateManyUserInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutUserInput | UserRoleUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutUserInput | UserRoleUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type UsersUpdateOneWithoutCreatedUsersNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedUsersInput, UsersUncheckedCreateWithoutCreatedUsersInput>
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedUsersInput
    upsert?: UsersUpsertWithoutCreatedUsersInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutCreatedUsersInput, UsersUpdateWithoutCreatedUsersInput>, UsersUncheckedUpdateWithoutCreatedUsersInput>
  }

  export type UsersUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedByUserInput, UsersUncheckedCreateWithoutCreatedByUserInput> | UsersCreateWithoutCreatedByUserInput[] | UsersUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedByUserInput | UsersCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: UsersUpsertWithWhereUniqueWithoutCreatedByUserInput | UsersUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: UsersCreateManyCreatedByUserInputEnvelope
    set?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    disconnect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    delete?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    update?: UsersUpdateWithWhereUniqueWithoutCreatedByUserInput | UsersUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: UsersUpdateManyWithWhereWithoutCreatedByUserInput | UsersUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: UsersScalarWhereInput | UsersScalarWhereInput[]
  }

  export type UsersUpdateOneWithoutUpdatedUsersNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedUsersInput, UsersUncheckedCreateWithoutUpdatedUsersInput>
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedUsersInput
    upsert?: UsersUpsertWithoutUpdatedUsersInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutUpdatedUsersInput, UsersUpdateWithoutUpdatedUsersInput>, UsersUncheckedUpdateWithoutUpdatedUsersInput>
  }

  export type UsersUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedByUserInput, UsersUncheckedCreateWithoutUpdatedByUserInput> | UsersCreateWithoutUpdatedByUserInput[] | UsersUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedByUserInput | UsersCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: UsersUpsertWithWhereUniqueWithoutUpdatedByUserInput | UsersUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: UsersCreateManyUpdatedByUserInputEnvelope
    set?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    disconnect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    delete?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    update?: UsersUpdateWithWhereUniqueWithoutUpdatedByUserInput | UsersUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: UsersUpdateManyWithWhereWithoutUpdatedByUserInput | UsersUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: UsersScalarWhereInput | UsersScalarWhereInput[]
  }

  export type RefreshTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUserInput | RefreshTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUserInput | RefreshTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUserInput | RefreshTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type ResetTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<ResetTokenCreateWithoutUserInput, ResetTokenUncheckedCreateWithoutUserInput> | ResetTokenCreateWithoutUserInput[] | ResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResetTokenCreateOrConnectWithoutUserInput | ResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: ResetTokenUpsertWithWhereUniqueWithoutUserInput | ResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ResetTokenCreateManyUserInputEnvelope
    set?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    disconnect?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    delete?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    connect?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    update?: ResetTokenUpdateWithWhereUniqueWithoutUserInput | ResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ResetTokenUpdateManyWithWhereWithoutUserInput | ResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ResetTokenScalarWhereInput | ResetTokenScalarWhereInput[]
  }

  export type BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<BookingsCreateWithoutCreatedByUserInput, BookingsUncheckedCreateWithoutCreatedByUserInput> | BookingsCreateWithoutCreatedByUserInput[] | BookingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutCreatedByUserInput | BookingsCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutCreatedByUserInput | BookingsUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: BookingsCreateManyCreatedByUserInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutCreatedByUserInput | BookingsUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutCreatedByUserInput | BookingsUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<BookingsCreateWithoutUpdatedByUserInput, BookingsUncheckedCreateWithoutUpdatedByUserInput> | BookingsCreateWithoutUpdatedByUserInput[] | BookingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUpdatedByUserInput | BookingsCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutUpdatedByUserInput | BookingsUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: BookingsCreateManyUpdatedByUserInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutUpdatedByUserInput | BookingsUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutUpdatedByUserInput | BookingsUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type BookingsUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<BookingsCreateWithoutUserInput, BookingsUncheckedCreateWithoutUserInput> | BookingsCreateWithoutUserInput[] | BookingsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BookingsCreateOrConnectWithoutUserInput | BookingsCreateOrConnectWithoutUserInput[]
    upsert?: BookingsUpsertWithWhereUniqueWithoutUserInput | BookingsUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: BookingsCreateManyUserInputEnvelope
    set?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    disconnect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    delete?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    connect?: BookingsWhereUniqueInput | BookingsWhereUniqueInput[]
    update?: BookingsUpdateWithWhereUniqueWithoutUserInput | BookingsUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: BookingsUpdateManyWithWhereWithoutUserInput | BookingsUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
  }

  export type ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<ListingImagesCreateWithoutCreatedByUserInput, ListingImagesUncheckedCreateWithoutCreatedByUserInput> | ListingImagesCreateWithoutCreatedByUserInput[] | ListingImagesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutCreatedByUserInput | ListingImagesCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: ListingImagesUpsertWithWhereUniqueWithoutCreatedByUserInput | ListingImagesUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: ListingImagesCreateManyCreatedByUserInputEnvelope
    set?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    disconnect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    delete?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    update?: ListingImagesUpdateWithWhereUniqueWithoutCreatedByUserInput | ListingImagesUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: ListingImagesUpdateManyWithWhereWithoutCreatedByUserInput | ListingImagesUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
  }

  export type ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<ListingImagesCreateWithoutUpdatedByUserInput, ListingImagesUncheckedCreateWithoutUpdatedByUserInput> | ListingImagesCreateWithoutUpdatedByUserInput[] | ListingImagesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingImagesCreateOrConnectWithoutUpdatedByUserInput | ListingImagesCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: ListingImagesUpsertWithWhereUniqueWithoutUpdatedByUserInput | ListingImagesUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: ListingImagesCreateManyUpdatedByUserInputEnvelope
    set?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    disconnect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    delete?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    connect?: ListingImagesWhereUniqueInput | ListingImagesWhereUniqueInput[]
    update?: ListingImagesUpdateWithWhereUniqueWithoutUpdatedByUserInput | ListingImagesUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: ListingImagesUpdateManyWithWhereWithoutUpdatedByUserInput | ListingImagesUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
  }

  export type ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<ListingsCreateWithoutCreatedByUserInput, ListingsUncheckedCreateWithoutCreatedByUserInput> | ListingsCreateWithoutCreatedByUserInput[] | ListingsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutCreatedByUserInput | ListingsCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: ListingsUpsertWithWhereUniqueWithoutCreatedByUserInput | ListingsUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: ListingsCreateManyCreatedByUserInputEnvelope
    set?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    disconnect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    delete?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    update?: ListingsUpdateWithWhereUniqueWithoutCreatedByUserInput | ListingsUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: ListingsUpdateManyWithWhereWithoutCreatedByUserInput | ListingsUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: ListingsScalarWhereInput | ListingsScalarWhereInput[]
  }

  export type ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<ListingsCreateWithoutUpdatedByUserInput, ListingsUncheckedCreateWithoutUpdatedByUserInput> | ListingsCreateWithoutUpdatedByUserInput[] | ListingsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ListingsCreateOrConnectWithoutUpdatedByUserInput | ListingsCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: ListingsUpsertWithWhereUniqueWithoutUpdatedByUserInput | ListingsUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: ListingsCreateManyUpdatedByUserInputEnvelope
    set?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    disconnect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    delete?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    connect?: ListingsWhereUniqueInput | ListingsWhereUniqueInput[]
    update?: ListingsUpdateWithWhereUniqueWithoutUpdatedByUserInput | ListingsUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: ListingsUpdateManyWithWhereWithoutUpdatedByUserInput | ListingsUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: ListingsScalarWhereInput | ListingsScalarWhereInput[]
  }

  export type ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<ReviewsCreateWithoutCreatedByUserInput, ReviewsUncheckedCreateWithoutCreatedByUserInput> | ReviewsCreateWithoutCreatedByUserInput[] | ReviewsUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutCreatedByUserInput | ReviewsCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutCreatedByUserInput | ReviewsUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: ReviewsCreateManyCreatedByUserInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutCreatedByUserInput | ReviewsUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutCreatedByUserInput | ReviewsUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<ReviewsCreateWithoutUpdatedByUserInput, ReviewsUncheckedCreateWithoutUpdatedByUserInput> | ReviewsCreateWithoutUpdatedByUserInput[] | ReviewsUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUpdatedByUserInput | ReviewsCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutUpdatedByUserInput | ReviewsUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: ReviewsCreateManyUpdatedByUserInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutUpdatedByUserInput | ReviewsUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutUpdatedByUserInput | ReviewsUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type ReviewsUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ReviewsCreateWithoutUserInput, ReviewsUncheckedCreateWithoutUserInput> | ReviewsCreateWithoutUserInput[] | ReviewsUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ReviewsCreateOrConnectWithoutUserInput | ReviewsCreateOrConnectWithoutUserInput[]
    upsert?: ReviewsUpsertWithWhereUniqueWithoutUserInput | ReviewsUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ReviewsCreateManyUserInputEnvelope
    set?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    disconnect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    delete?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    connect?: ReviewsWhereUniqueInput | ReviewsWhereUniqueInput[]
    update?: ReviewsUpdateWithWhereUniqueWithoutUserInput | ReviewsUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ReviewsUpdateManyWithWhereWithoutUserInput | ReviewsUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
  }

  export type RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<RolesCreateWithoutCreatedByUserInput, RolesUncheckedCreateWithoutCreatedByUserInput> | RolesCreateWithoutCreatedByUserInput[] | RolesUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutCreatedByUserInput | RolesCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: RolesUpsertWithWhereUniqueWithoutCreatedByUserInput | RolesUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: RolesCreateManyCreatedByUserInputEnvelope
    set?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    disconnect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    delete?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    update?: RolesUpdateWithWhereUniqueWithoutCreatedByUserInput | RolesUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: RolesUpdateManyWithWhereWithoutCreatedByUserInput | RolesUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: RolesScalarWhereInput | RolesScalarWhereInput[]
  }

  export type RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<RolesCreateWithoutUpdatedByUserInput, RolesUncheckedCreateWithoutUpdatedByUserInput> | RolesCreateWithoutUpdatedByUserInput[] | RolesUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: RolesCreateOrConnectWithoutUpdatedByUserInput | RolesCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: RolesUpsertWithWhereUniqueWithoutUpdatedByUserInput | RolesUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: RolesCreateManyUpdatedByUserInputEnvelope
    set?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    disconnect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    delete?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    connect?: RolesWhereUniqueInput | RolesWhereUniqueInput[]
    update?: RolesUpdateWithWhereUniqueWithoutUpdatedByUserInput | RolesUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: RolesUpdateManyWithWhereWithoutUpdatedByUserInput | RolesUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: RolesScalarWhereInput | RolesScalarWhereInput[]
  }

  export type UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<UserRoleCreateWithoutCreatedByUserInput, UserRoleUncheckedCreateWithoutCreatedByUserInput> | UserRoleCreateWithoutCreatedByUserInput[] | UserRoleUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutCreatedByUserInput | UserRoleCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutCreatedByUserInput | UserRoleUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: UserRoleCreateManyCreatedByUserInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutCreatedByUserInput | UserRoleUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutCreatedByUserInput | UserRoleUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<UserRoleCreateWithoutUpdatedByUserInput, UserRoleUncheckedCreateWithoutUpdatedByUserInput> | UserRoleCreateWithoutUpdatedByUserInput[] | UserRoleUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUpdatedByUserInput | UserRoleCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutUpdatedByUserInput | UserRoleUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: UserRoleCreateManyUpdatedByUserInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutUpdatedByUserInput | UserRoleUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutUpdatedByUserInput | UserRoleUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type UserRoleUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserRoleCreateWithoutUserInput, UserRoleUncheckedCreateWithoutUserInput> | UserRoleCreateWithoutUserInput[] | UserRoleUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserRoleCreateOrConnectWithoutUserInput | UserRoleCreateOrConnectWithoutUserInput[]
    upsert?: UserRoleUpsertWithWhereUniqueWithoutUserInput | UserRoleUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserRoleCreateManyUserInputEnvelope
    set?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    disconnect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    delete?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    connect?: UserRoleWhereUniqueInput | UserRoleWhereUniqueInput[]
    update?: UserRoleUpdateWithWhereUniqueWithoutUserInput | UserRoleUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserRoleUpdateManyWithWhereWithoutUserInput | UserRoleUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
  }

  export type UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: XOR<UsersCreateWithoutCreatedByUserInput, UsersUncheckedCreateWithoutCreatedByUserInput> | UsersCreateWithoutCreatedByUserInput[] | UsersUncheckedCreateWithoutCreatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutCreatedByUserInput | UsersCreateOrConnectWithoutCreatedByUserInput[]
    upsert?: UsersUpsertWithWhereUniqueWithoutCreatedByUserInput | UsersUpsertWithWhereUniqueWithoutCreatedByUserInput[]
    createMany?: UsersCreateManyCreatedByUserInputEnvelope
    set?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    disconnect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    delete?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    update?: UsersUpdateWithWhereUniqueWithoutCreatedByUserInput | UsersUpdateWithWhereUniqueWithoutCreatedByUserInput[]
    updateMany?: UsersUpdateManyWithWhereWithoutCreatedByUserInput | UsersUpdateManyWithWhereWithoutCreatedByUserInput[]
    deleteMany?: UsersScalarWhereInput | UsersScalarWhereInput[]
  }

  export type UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput = {
    create?: XOR<UsersCreateWithoutUpdatedByUserInput, UsersUncheckedCreateWithoutUpdatedByUserInput> | UsersCreateWithoutUpdatedByUserInput[] | UsersUncheckedCreateWithoutUpdatedByUserInput[]
    connectOrCreate?: UsersCreateOrConnectWithoutUpdatedByUserInput | UsersCreateOrConnectWithoutUpdatedByUserInput[]
    upsert?: UsersUpsertWithWhereUniqueWithoutUpdatedByUserInput | UsersUpsertWithWhereUniqueWithoutUpdatedByUserInput[]
    createMany?: UsersCreateManyUpdatedByUserInputEnvelope
    set?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    disconnect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    delete?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    connect?: UsersWhereUniqueInput | UsersWhereUniqueInput[]
    update?: UsersUpdateWithWhereUniqueWithoutUpdatedByUserInput | UsersUpdateWithWhereUniqueWithoutUpdatedByUserInput[]
    updateMany?: UsersUpdateManyWithWhereWithoutUpdatedByUserInput | UsersUpdateManyWithWhereWithoutUpdatedByUserInput[]
    deleteMany?: UsersScalarWhereInput | UsersScalarWhereInput[]
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUserInput | RefreshTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUserInput | RefreshTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUserInput | RefreshTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type ResetTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ResetTokenCreateWithoutUserInput, ResetTokenUncheckedCreateWithoutUserInput> | ResetTokenCreateWithoutUserInput[] | ResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResetTokenCreateOrConnectWithoutUserInput | ResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: ResetTokenUpsertWithWhereUniqueWithoutUserInput | ResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ResetTokenCreateManyUserInputEnvelope
    set?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    disconnect?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    delete?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    connect?: ResetTokenWhereUniqueInput | ResetTokenWhereUniqueInput[]
    update?: ResetTokenUpdateWithWhereUniqueWithoutUserInput | ResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ResetTokenUpdateManyWithWhereWithoutUserInput | ResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ResetTokenScalarWhereInput | ResetTokenScalarWhereInput[]
  }

  export type UsersCreateNestedOneWithoutRefreshTokenInput = {
    create?: XOR<UsersCreateWithoutRefreshTokenInput, UsersUncheckedCreateWithoutRefreshTokenInput>
    connectOrCreate?: UsersCreateOrConnectWithoutRefreshTokenInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersUpdateOneRequiredWithoutRefreshTokenNestedInput = {
    create?: XOR<UsersCreateWithoutRefreshTokenInput, UsersUncheckedCreateWithoutRefreshTokenInput>
    connectOrCreate?: UsersCreateOrConnectWithoutRefreshTokenInput
    upsert?: UsersUpsertWithoutRefreshTokenInput
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutRefreshTokenInput, UsersUpdateWithoutRefreshTokenInput>, UsersUncheckedUpdateWithoutRefreshTokenInput>
  }

  export type UsersCreateNestedOneWithoutResetTokenInput = {
    create?: XOR<UsersCreateWithoutResetTokenInput, UsersUncheckedCreateWithoutResetTokenInput>
    connectOrCreate?: UsersCreateOrConnectWithoutResetTokenInput
    connect?: UsersWhereUniqueInput
  }

  export type UsersUpdateOneRequiredWithoutResetTokenNestedInput = {
    create?: XOR<UsersCreateWithoutResetTokenInput, UsersUncheckedCreateWithoutResetTokenInput>
    connectOrCreate?: UsersCreateOrConnectWithoutResetTokenInput
    upsert?: UsersUpsertWithoutResetTokenInput
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutResetTokenInput, UsersUpdateWithoutResetTokenInput>, UsersUncheckedUpdateWithoutResetTokenInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumbookingstatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.bookingstatus | EnumbookingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumbookingstatusNullableFilter<$PrismaModel> | $Enums.bookingstatus | null
  }

  export type NestedEnumbookingstatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.bookingstatus | EnumbookingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.bookingstatus[] | ListEnumbookingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumbookingstatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.bookingstatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumbookingstatusNullableFilter<$PrismaModel>
    _max?: NestedEnumbookingstatusNullableFilter<$PrismaModel>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedEnumlistingstatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.listingstatus | EnumlistingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumlistingstatusNullableFilter<$PrismaModel> | $Enums.listingstatus | null
  }

  export type NestedEnumpropertytypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.propertytype | EnumpropertytypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumpropertytypeNullableFilter<$PrismaModel> | $Enums.propertytype | null
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumlistingstatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.listingstatus | EnumlistingstatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.listingstatus[] | ListEnumlistingstatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumlistingstatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.listingstatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumlistingstatusNullableFilter<$PrismaModel>
    _max?: NestedEnumlistingstatusNullableFilter<$PrismaModel>
  }

  export type NestedEnumpropertytypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.propertytype | EnumpropertytypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.propertytype[] | ListEnumpropertytypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumpropertytypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.propertytype | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumpropertytypeNullableFilter<$PrismaModel>
    _max?: NestedEnumpropertytypeNullableFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type UsersCreateWithoutCreatedRolesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedRolesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedRolesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedRolesInput, UsersUncheckedCreateWithoutCreatedRolesInput>
  }

  export type UsersCreateWithoutUpdatedRolesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedRolesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedRolesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedRolesInput, UsersUncheckedCreateWithoutUpdatedRolesInput>
  }

  export type UserRoleCreateWithoutRoleInput = {
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedUserRolesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUserRolesInput
    user: UsersCreateNestedOneWithoutUserRolesInput
  }

  export type UserRoleUncheckedCreateWithoutRoleInput = {
    userId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleCreateOrConnectWithoutRoleInput = {
    where: UserRoleWhereUniqueInput
    create: XOR<UserRoleCreateWithoutRoleInput, UserRoleUncheckedCreateWithoutRoleInput>
  }

  export type UserRoleCreateManyRoleInputEnvelope = {
    data: UserRoleCreateManyRoleInput | UserRoleCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type UsersUpsertWithoutCreatedRolesInput = {
    update: XOR<UsersUpdateWithoutCreatedRolesInput, UsersUncheckedUpdateWithoutCreatedRolesInput>
    create: XOR<UsersCreateWithoutCreatedRolesInput, UsersUncheckedCreateWithoutCreatedRolesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedRolesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedRolesInput, UsersUncheckedUpdateWithoutCreatedRolesInput>
  }

  export type UsersUpdateWithoutCreatedRolesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithoutUpdatedRolesInput = {
    update: XOR<UsersUpdateWithoutUpdatedRolesInput, UsersUncheckedUpdateWithoutUpdatedRolesInput>
    create: XOR<UsersCreateWithoutUpdatedRolesInput, UsersUncheckedCreateWithoutUpdatedRolesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedRolesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedRolesInput, UsersUncheckedUpdateWithoutUpdatedRolesInput>
  }

  export type UsersUpdateWithoutUpdatedRolesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserRoleUpsertWithWhereUniqueWithoutRoleInput = {
    where: UserRoleWhereUniqueInput
    update: XOR<UserRoleUpdateWithoutRoleInput, UserRoleUncheckedUpdateWithoutRoleInput>
    create: XOR<UserRoleCreateWithoutRoleInput, UserRoleUncheckedCreateWithoutRoleInput>
  }

  export type UserRoleUpdateWithWhereUniqueWithoutRoleInput = {
    where: UserRoleWhereUniqueInput
    data: XOR<UserRoleUpdateWithoutRoleInput, UserRoleUncheckedUpdateWithoutRoleInput>
  }

  export type UserRoleUpdateManyWithWhereWithoutRoleInput = {
    where: UserRoleScalarWhereInput
    data: XOR<UserRoleUpdateManyMutationInput, UserRoleUncheckedUpdateManyWithoutRoleInput>
  }

  export type UserRoleScalarWhereInput = {
    AND?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
    OR?: UserRoleScalarWhereInput[]
    NOT?: UserRoleScalarWhereInput | UserRoleScalarWhereInput[]
    userId?: IntFilter<"UserRole"> | number
    roleId?: IntFilter<"UserRole"> | number
    dateCreation?: DateTimeNullableFilter<"UserRole"> | Date | string | null
    createdBy?: IntNullableFilter<"UserRole"> | number | null
    updatedAt?: DateTimeNullableFilter<"UserRole"> | Date | string | null
    updatedBy?: IntNullableFilter<"UserRole"> | number | null
  }

  export type ListingsCreateWithoutAvailabilitiesInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    bookings?: BookingsCreateNestedManyWithoutListingInput
    images?: ListingImagesCreateNestedManyWithoutListingInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingsInput
    reviews?: ReviewsCreateNestedManyWithoutListingInput
  }

  export type ListingsUncheckedCreateWithoutAvailabilitiesInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    bookings?: BookingsUncheckedCreateNestedManyWithoutListingInput
    images?: ListingImagesUncheckedCreateNestedManyWithoutListingInput
    reviews?: ReviewsUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsCreateOrConnectWithoutAvailabilitiesInput = {
    where: ListingsWhereUniqueInput
    create: XOR<ListingsCreateWithoutAvailabilitiesInput, ListingsUncheckedCreateWithoutAvailabilitiesInput>
  }

  export type ListingsUpsertWithoutAvailabilitiesInput = {
    update: XOR<ListingsUpdateWithoutAvailabilitiesInput, ListingsUncheckedUpdateWithoutAvailabilitiesInput>
    create: XOR<ListingsCreateWithoutAvailabilitiesInput, ListingsUncheckedCreateWithoutAvailabilitiesInput>
    where?: ListingsWhereInput
  }

  export type ListingsUpdateToOneWithWhereWithoutAvailabilitiesInput = {
    where?: ListingsWhereInput
    data: XOR<ListingsUpdateWithoutAvailabilitiesInput, ListingsUncheckedUpdateWithoutAvailabilitiesInput>
  }

  export type ListingsUpdateWithoutAvailabilitiesInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    bookings?: BookingsUpdateManyWithoutListingNestedInput
    images?: ListingImagesUpdateManyWithoutListingNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedListingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingsNestedInput
    reviews?: ReviewsUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateWithoutAvailabilitiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    bookings?: BookingsUncheckedUpdateManyWithoutListingNestedInput
    images?: ListingImagesUncheckedUpdateManyWithoutListingNestedInput
    reviews?: ReviewsUncheckedUpdateManyWithoutListingNestedInput
  }

  export type UsersCreateWithoutCreatedBookingsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedBookingsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedBookingsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedBookingsInput, UsersUncheckedCreateWithoutCreatedBookingsInput>
  }

  export type ListingsCreateWithoutBookingsInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityCreateNestedManyWithoutListingInput
    images?: ListingImagesCreateNestedManyWithoutListingInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingsInput
    reviews?: ReviewsCreateNestedManyWithoutListingInput
  }

  export type ListingsUncheckedCreateWithoutBookingsInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityUncheckedCreateNestedManyWithoutListingInput
    images?: ListingImagesUncheckedCreateNestedManyWithoutListingInput
    reviews?: ReviewsUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsCreateOrConnectWithoutBookingsInput = {
    where: ListingsWhereUniqueInput
    create: XOR<ListingsCreateWithoutBookingsInput, ListingsUncheckedCreateWithoutBookingsInput>
  }

  export type UsersCreateWithoutUpdatedBookingsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedBookingsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedBookingsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedBookingsInput, UsersUncheckedCreateWithoutUpdatedBookingsInput>
  }

  export type UsersCreateWithoutUserBookingsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUserBookingsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUserBookingsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUserBookingsInput, UsersUncheckedCreateWithoutUserBookingsInput>
  }

  export type UsersUpsertWithoutCreatedBookingsInput = {
    update: XOR<UsersUpdateWithoutCreatedBookingsInput, UsersUncheckedUpdateWithoutCreatedBookingsInput>
    create: XOR<UsersCreateWithoutCreatedBookingsInput, UsersUncheckedCreateWithoutCreatedBookingsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedBookingsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedBookingsInput, UsersUncheckedUpdateWithoutCreatedBookingsInput>
  }

  export type UsersUpdateWithoutCreatedBookingsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedBookingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ListingsUpsertWithoutBookingsInput = {
    update: XOR<ListingsUpdateWithoutBookingsInput, ListingsUncheckedUpdateWithoutBookingsInput>
    create: XOR<ListingsCreateWithoutBookingsInput, ListingsUncheckedCreateWithoutBookingsInput>
    where?: ListingsWhereInput
  }

  export type ListingsUpdateToOneWithWhereWithoutBookingsInput = {
    where?: ListingsWhereInput
    data: XOR<ListingsUpdateWithoutBookingsInput, ListingsUncheckedUpdateWithoutBookingsInput>
  }

  export type ListingsUpdateWithoutBookingsInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUpdateManyWithoutListingNestedInput
    images?: ListingImagesUpdateManyWithoutListingNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedListingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingsNestedInput
    reviews?: ReviewsUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateWithoutBookingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUncheckedUpdateManyWithoutListingNestedInput
    images?: ListingImagesUncheckedUpdateManyWithoutListingNestedInput
    reviews?: ReviewsUncheckedUpdateManyWithoutListingNestedInput
  }

  export type UsersUpsertWithoutUpdatedBookingsInput = {
    update: XOR<UsersUpdateWithoutUpdatedBookingsInput, UsersUncheckedUpdateWithoutUpdatedBookingsInput>
    create: XOR<UsersCreateWithoutUpdatedBookingsInput, UsersUncheckedCreateWithoutUpdatedBookingsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedBookingsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedBookingsInput, UsersUncheckedUpdateWithoutUpdatedBookingsInput>
  }

  export type UsersUpdateWithoutUpdatedBookingsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedBookingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithoutUserBookingsInput = {
    update: XOR<UsersUpdateWithoutUserBookingsInput, UsersUncheckedUpdateWithoutUserBookingsInput>
    create: XOR<UsersCreateWithoutUserBookingsInput, UsersUncheckedCreateWithoutUserBookingsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUserBookingsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUserBookingsInput, UsersUncheckedUpdateWithoutUserBookingsInput>
  }

  export type UsersUpdateWithoutUserBookingsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUserBookingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersCreateWithoutCreatedListingImagesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedListingImagesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedListingImagesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedListingImagesInput, UsersUncheckedCreateWithoutCreatedListingImagesInput>
  }

  export type ListingsCreateWithoutImagesInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityCreateNestedManyWithoutListingInput
    bookings?: BookingsCreateNestedManyWithoutListingInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingsInput
    reviews?: ReviewsCreateNestedManyWithoutListingInput
  }

  export type ListingsUncheckedCreateWithoutImagesInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityUncheckedCreateNestedManyWithoutListingInput
    bookings?: BookingsUncheckedCreateNestedManyWithoutListingInput
    reviews?: ReviewsUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsCreateOrConnectWithoutImagesInput = {
    where: ListingsWhereUniqueInput
    create: XOR<ListingsCreateWithoutImagesInput, ListingsUncheckedCreateWithoutImagesInput>
  }

  export type UsersCreateWithoutUpdatedListingImagesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedListingImagesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedListingImagesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedListingImagesInput, UsersUncheckedCreateWithoutUpdatedListingImagesInput>
  }

  export type UsersUpsertWithoutCreatedListingImagesInput = {
    update: XOR<UsersUpdateWithoutCreatedListingImagesInput, UsersUncheckedUpdateWithoutCreatedListingImagesInput>
    create: XOR<UsersCreateWithoutCreatedListingImagesInput, UsersUncheckedCreateWithoutCreatedListingImagesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedListingImagesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedListingImagesInput, UsersUncheckedUpdateWithoutCreatedListingImagesInput>
  }

  export type UsersUpdateWithoutCreatedListingImagesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedListingImagesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ListingsUpsertWithoutImagesInput = {
    update: XOR<ListingsUpdateWithoutImagesInput, ListingsUncheckedUpdateWithoutImagesInput>
    create: XOR<ListingsCreateWithoutImagesInput, ListingsUncheckedCreateWithoutImagesInput>
    where?: ListingsWhereInput
  }

  export type ListingsUpdateToOneWithWhereWithoutImagesInput = {
    where?: ListingsWhereInput
    data: XOR<ListingsUpdateWithoutImagesInput, ListingsUncheckedUpdateWithoutImagesInput>
  }

  export type ListingsUpdateWithoutImagesInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUpdateManyWithoutListingNestedInput
    bookings?: BookingsUpdateManyWithoutListingNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedListingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingsNestedInput
    reviews?: ReviewsUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateWithoutImagesInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUncheckedUpdateManyWithoutListingNestedInput
    bookings?: BookingsUncheckedUpdateManyWithoutListingNestedInput
    reviews?: ReviewsUncheckedUpdateManyWithoutListingNestedInput
  }

  export type UsersUpsertWithoutUpdatedListingImagesInput = {
    update: XOR<UsersUpdateWithoutUpdatedListingImagesInput, UsersUncheckedUpdateWithoutUpdatedListingImagesInput>
    create: XOR<UsersCreateWithoutUpdatedListingImagesInput, UsersUncheckedCreateWithoutUpdatedListingImagesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedListingImagesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedListingImagesInput, UsersUncheckedUpdateWithoutUpdatedListingImagesInput>
  }

  export type UsersUpdateWithoutUpdatedListingImagesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedListingImagesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AvailabilityCreateWithoutListingInput = {
    startDate: Date | string
    endDate: Date | string
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type AvailabilityUncheckedCreateWithoutListingInput = {
    id?: number
    startDate: Date | string
    endDate: Date | string
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type AvailabilityCreateOrConnectWithoutListingInput = {
    where: AvailabilityWhereUniqueInput
    create: XOR<AvailabilityCreateWithoutListingInput, AvailabilityUncheckedCreateWithoutListingInput>
  }

  export type AvailabilityCreateManyListingInputEnvelope = {
    data: AvailabilityCreateManyListingInput | AvailabilityCreateManyListingInput[]
    skipDuplicates?: boolean
  }

  export type BookingsCreateWithoutListingInput = {
    startDate?: Date | string | null
    endDate?: Date | string | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedBookingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedBookingsInput
    user?: UsersCreateNestedOneWithoutUserBookingsInput
  }

  export type BookingsUncheckedCreateWithoutListingInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsCreateOrConnectWithoutListingInput = {
    where: BookingsWhereUniqueInput
    create: XOR<BookingsCreateWithoutListingInput, BookingsUncheckedCreateWithoutListingInput>
  }

  export type BookingsCreateManyListingInputEnvelope = {
    data: BookingsCreateManyListingInput | BookingsCreateManyListingInput[]
    skipDuplicates?: boolean
  }

  export type ListingImagesCreateWithoutListingInput = {
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingImagesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingImagesInput
  }

  export type ListingImagesUncheckedCreateWithoutListingInput = {
    id?: number
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesCreateOrConnectWithoutListingInput = {
    where: ListingImagesWhereUniqueInput
    create: XOR<ListingImagesCreateWithoutListingInput, ListingImagesUncheckedCreateWithoutListingInput>
  }

  export type ListingImagesCreateManyListingInputEnvelope = {
    data: ListingImagesCreateManyListingInput | ListingImagesCreateManyListingInput[]
    skipDuplicates?: boolean
  }

  export type UsersCreateWithoutCreatedListingsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedListingsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedListingsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedListingsInput, UsersUncheckedCreateWithoutCreatedListingsInput>
  }

  export type UsersCreateWithoutUpdatedListingsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedListingsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedListingsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedListingsInput, UsersUncheckedCreateWithoutUpdatedListingsInput>
  }

  export type ReviewsCreateWithoutListingInput = {
    content?: string | null
    rating?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedReviewsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedReviewsInput
    user?: UsersCreateNestedOneWithoutUserReviewsInput
  }

  export type ReviewsUncheckedCreateWithoutListingInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsCreateOrConnectWithoutListingInput = {
    where: ReviewsWhereUniqueInput
    create: XOR<ReviewsCreateWithoutListingInput, ReviewsUncheckedCreateWithoutListingInput>
  }

  export type ReviewsCreateManyListingInputEnvelope = {
    data: ReviewsCreateManyListingInput | ReviewsCreateManyListingInput[]
    skipDuplicates?: boolean
  }

  export type AvailabilityUpsertWithWhereUniqueWithoutListingInput = {
    where: AvailabilityWhereUniqueInput
    update: XOR<AvailabilityUpdateWithoutListingInput, AvailabilityUncheckedUpdateWithoutListingInput>
    create: XOR<AvailabilityCreateWithoutListingInput, AvailabilityUncheckedCreateWithoutListingInput>
  }

  export type AvailabilityUpdateWithWhereUniqueWithoutListingInput = {
    where: AvailabilityWhereUniqueInput
    data: XOR<AvailabilityUpdateWithoutListingInput, AvailabilityUncheckedUpdateWithoutListingInput>
  }

  export type AvailabilityUpdateManyWithWhereWithoutListingInput = {
    where: AvailabilityScalarWhereInput
    data: XOR<AvailabilityUpdateManyMutationInput, AvailabilityUncheckedUpdateManyWithoutListingInput>
  }

  export type AvailabilityScalarWhereInput = {
    AND?: AvailabilityScalarWhereInput | AvailabilityScalarWhereInput[]
    OR?: AvailabilityScalarWhereInput[]
    NOT?: AvailabilityScalarWhereInput | AvailabilityScalarWhereInput[]
    id?: IntFilter<"Availability"> | number
    listingId?: IntFilter<"Availability"> | number
    startDate?: DateTimeFilter<"Availability"> | Date | string
    endDate?: DateTimeFilter<"Availability"> | Date | string
    createdAt?: DateTimeNullableFilter<"Availability"> | Date | string | null
    createdBy?: IntNullableFilter<"Availability"> | number | null
    updatedAt?: DateTimeNullableFilter<"Availability"> | Date | string | null
    updatedBy?: IntNullableFilter<"Availability"> | number | null
  }

  export type BookingsUpsertWithWhereUniqueWithoutListingInput = {
    where: BookingsWhereUniqueInput
    update: XOR<BookingsUpdateWithoutListingInput, BookingsUncheckedUpdateWithoutListingInput>
    create: XOR<BookingsCreateWithoutListingInput, BookingsUncheckedCreateWithoutListingInput>
  }

  export type BookingsUpdateWithWhereUniqueWithoutListingInput = {
    where: BookingsWhereUniqueInput
    data: XOR<BookingsUpdateWithoutListingInput, BookingsUncheckedUpdateWithoutListingInput>
  }

  export type BookingsUpdateManyWithWhereWithoutListingInput = {
    where: BookingsScalarWhereInput
    data: XOR<BookingsUpdateManyMutationInput, BookingsUncheckedUpdateManyWithoutListingInput>
  }

  export type BookingsScalarWhereInput = {
    AND?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
    OR?: BookingsScalarWhereInput[]
    NOT?: BookingsScalarWhereInput | BookingsScalarWhereInput[]
    id?: IntFilter<"Bookings"> | number
    startDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    userId?: IntNullableFilter<"Bookings"> | number | null
    listingId?: IntNullableFilter<"Bookings"> | number | null
    status?: EnumbookingstatusNullableFilter<"Bookings"> | $Enums.bookingstatus | null
    bookingDate?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    createdAt?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    createdBy?: IntNullableFilter<"Bookings"> | number | null
    updatedAt?: DateTimeNullableFilter<"Bookings"> | Date | string | null
    updatedBy?: IntNullableFilter<"Bookings"> | number | null
  }

  export type ListingImagesUpsertWithWhereUniqueWithoutListingInput = {
    where: ListingImagesWhereUniqueInput
    update: XOR<ListingImagesUpdateWithoutListingInput, ListingImagesUncheckedUpdateWithoutListingInput>
    create: XOR<ListingImagesCreateWithoutListingInput, ListingImagesUncheckedCreateWithoutListingInput>
  }

  export type ListingImagesUpdateWithWhereUniqueWithoutListingInput = {
    where: ListingImagesWhereUniqueInput
    data: XOR<ListingImagesUpdateWithoutListingInput, ListingImagesUncheckedUpdateWithoutListingInput>
  }

  export type ListingImagesUpdateManyWithWhereWithoutListingInput = {
    where: ListingImagesScalarWhereInput
    data: XOR<ListingImagesUpdateManyMutationInput, ListingImagesUncheckedUpdateManyWithoutListingInput>
  }

  export type ListingImagesScalarWhereInput = {
    AND?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
    OR?: ListingImagesScalarWhereInput[]
    NOT?: ListingImagesScalarWhereInput | ListingImagesScalarWhereInput[]
    id?: IntFilter<"ListingImages"> | number
    listingId?: IntNullableFilter<"ListingImages"> | number | null
    url?: StringNullableFilter<"ListingImages"> | string | null
    description?: StringNullableFilter<"ListingImages"> | string | null
    order?: IntNullableFilter<"ListingImages"> | number | null
    createdAt?: DateTimeNullableFilter<"ListingImages"> | Date | string | null
    createdBy?: IntNullableFilter<"ListingImages"> | number | null
    updatedAt?: DateTimeNullableFilter<"ListingImages"> | Date | string | null
    updatedBy?: IntNullableFilter<"ListingImages"> | number | null
  }

  export type UsersUpsertWithoutCreatedListingsInput = {
    update: XOR<UsersUpdateWithoutCreatedListingsInput, UsersUncheckedUpdateWithoutCreatedListingsInput>
    create: XOR<UsersCreateWithoutCreatedListingsInput, UsersUncheckedCreateWithoutCreatedListingsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedListingsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedListingsInput, UsersUncheckedUpdateWithoutCreatedListingsInput>
  }

  export type UsersUpdateWithoutCreatedListingsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedListingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithoutUpdatedListingsInput = {
    update: XOR<UsersUpdateWithoutUpdatedListingsInput, UsersUncheckedUpdateWithoutUpdatedListingsInput>
    create: XOR<UsersCreateWithoutUpdatedListingsInput, UsersUncheckedCreateWithoutUpdatedListingsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedListingsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedListingsInput, UsersUncheckedUpdateWithoutUpdatedListingsInput>
  }

  export type UsersUpdateWithoutUpdatedListingsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedListingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ReviewsUpsertWithWhereUniqueWithoutListingInput = {
    where: ReviewsWhereUniqueInput
    update: XOR<ReviewsUpdateWithoutListingInput, ReviewsUncheckedUpdateWithoutListingInput>
    create: XOR<ReviewsCreateWithoutListingInput, ReviewsUncheckedCreateWithoutListingInput>
  }

  export type ReviewsUpdateWithWhereUniqueWithoutListingInput = {
    where: ReviewsWhereUniqueInput
    data: XOR<ReviewsUpdateWithoutListingInput, ReviewsUncheckedUpdateWithoutListingInput>
  }

  export type ReviewsUpdateManyWithWhereWithoutListingInput = {
    where: ReviewsScalarWhereInput
    data: XOR<ReviewsUpdateManyMutationInput, ReviewsUncheckedUpdateManyWithoutListingInput>
  }

  export type ReviewsScalarWhereInput = {
    AND?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
    OR?: ReviewsScalarWhereInput[]
    NOT?: ReviewsScalarWhereInput | ReviewsScalarWhereInput[]
    id?: IntFilter<"Reviews"> | number
    content?: StringNullableFilter<"Reviews"> | string | null
    rating?: IntNullableFilter<"Reviews"> | number | null
    userId?: IntNullableFilter<"Reviews"> | number | null
    listingId?: IntNullableFilter<"Reviews"> | number | null
    createdAt?: DateTimeNullableFilter<"Reviews"> | Date | string | null
    createdBy?: IntNullableFilter<"Reviews"> | number | null
    updatedAt?: DateTimeNullableFilter<"Reviews"> | Date | string | null
    updatedBy?: IntNullableFilter<"Reviews"> | number | null
  }

  export type UsersCreateWithoutCreatedReviewsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedReviewsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedReviewsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedReviewsInput, UsersUncheckedCreateWithoutCreatedReviewsInput>
  }

  export type ListingsCreateWithoutReviewsInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityCreateNestedManyWithoutListingInput
    bookings?: BookingsCreateNestedManyWithoutListingInput
    images?: ListingImagesCreateNestedManyWithoutListingInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingsInput
  }

  export type ListingsUncheckedCreateWithoutReviewsInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityUncheckedCreateNestedManyWithoutListingInput
    bookings?: BookingsUncheckedCreateNestedManyWithoutListingInput
    images?: ListingImagesUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsCreateOrConnectWithoutReviewsInput = {
    where: ListingsWhereUniqueInput
    create: XOR<ListingsCreateWithoutReviewsInput, ListingsUncheckedCreateWithoutReviewsInput>
  }

  export type UsersCreateWithoutUpdatedReviewsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedReviewsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedReviewsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedReviewsInput, UsersUncheckedCreateWithoutUpdatedReviewsInput>
  }

  export type UsersCreateWithoutUserReviewsInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUserReviewsInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUserReviewsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUserReviewsInput, UsersUncheckedCreateWithoutUserReviewsInput>
  }

  export type UsersUpsertWithoutCreatedReviewsInput = {
    update: XOR<UsersUpdateWithoutCreatedReviewsInput, UsersUncheckedUpdateWithoutCreatedReviewsInput>
    create: XOR<UsersCreateWithoutCreatedReviewsInput, UsersUncheckedCreateWithoutCreatedReviewsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedReviewsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedReviewsInput, UsersUncheckedUpdateWithoutCreatedReviewsInput>
  }

  export type UsersUpdateWithoutCreatedReviewsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedReviewsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ListingsUpsertWithoutReviewsInput = {
    update: XOR<ListingsUpdateWithoutReviewsInput, ListingsUncheckedUpdateWithoutReviewsInput>
    create: XOR<ListingsCreateWithoutReviewsInput, ListingsUncheckedCreateWithoutReviewsInput>
    where?: ListingsWhereInput
  }

  export type ListingsUpdateToOneWithWhereWithoutReviewsInput = {
    where?: ListingsWhereInput
    data: XOR<ListingsUpdateWithoutReviewsInput, ListingsUncheckedUpdateWithoutReviewsInput>
  }

  export type ListingsUpdateWithoutReviewsInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUpdateManyWithoutListingNestedInput
    bookings?: BookingsUpdateManyWithoutListingNestedInput
    images?: ListingImagesUpdateManyWithoutListingNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedListingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingsNestedInput
  }

  export type ListingsUncheckedUpdateWithoutReviewsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUncheckedUpdateManyWithoutListingNestedInput
    bookings?: BookingsUncheckedUpdateManyWithoutListingNestedInput
    images?: ListingImagesUncheckedUpdateManyWithoutListingNestedInput
  }

  export type UsersUpsertWithoutUpdatedReviewsInput = {
    update: XOR<UsersUpdateWithoutUpdatedReviewsInput, UsersUncheckedUpdateWithoutUpdatedReviewsInput>
    create: XOR<UsersCreateWithoutUpdatedReviewsInput, UsersUncheckedCreateWithoutUpdatedReviewsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedReviewsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedReviewsInput, UsersUncheckedUpdateWithoutUpdatedReviewsInput>
  }

  export type UsersUpdateWithoutUpdatedReviewsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedReviewsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithoutUserReviewsInput = {
    update: XOR<UsersUpdateWithoutUserReviewsInput, UsersUncheckedUpdateWithoutUserReviewsInput>
    create: XOR<UsersCreateWithoutUserReviewsInput, UsersUncheckedCreateWithoutUserReviewsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUserReviewsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUserReviewsInput, UsersUncheckedUpdateWithoutUserReviewsInput>
  }

  export type UsersUpdateWithoutUserReviewsInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUserReviewsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersCreateWithoutCreatedUserRolesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedUserRolesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedUserRolesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedUserRolesInput, UsersUncheckedCreateWithoutCreatedUserRolesInput>
  }

  export type RolesCreateWithoutUserRolesInput = {
    name?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedRolesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedRolesInput
  }

  export type RolesUncheckedCreateWithoutUserRolesInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type RolesCreateOrConnectWithoutUserRolesInput = {
    where: RolesWhereUniqueInput
    create: XOR<RolesCreateWithoutUserRolesInput, RolesUncheckedCreateWithoutUserRolesInput>
  }

  export type UsersCreateWithoutUpdatedUserRolesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedUserRolesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedUserRolesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedUserRolesInput, UsersUncheckedCreateWithoutUpdatedUserRolesInput>
  }

  export type UsersCreateWithoutUserRolesInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUserRolesInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUserRolesInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUserRolesInput, UsersUncheckedCreateWithoutUserRolesInput>
  }

  export type UsersUpsertWithoutCreatedUserRolesInput = {
    update: XOR<UsersUpdateWithoutCreatedUserRolesInput, UsersUncheckedUpdateWithoutCreatedUserRolesInput>
    create: XOR<UsersCreateWithoutCreatedUserRolesInput, UsersUncheckedCreateWithoutCreatedUserRolesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedUserRolesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedUserRolesInput, UsersUncheckedUpdateWithoutCreatedUserRolesInput>
  }

  export type UsersUpdateWithoutCreatedUserRolesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedUserRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RolesUpsertWithoutUserRolesInput = {
    update: XOR<RolesUpdateWithoutUserRolesInput, RolesUncheckedUpdateWithoutUserRolesInput>
    create: XOR<RolesCreateWithoutUserRolesInput, RolesUncheckedCreateWithoutUserRolesInput>
    where?: RolesWhereInput
  }

  export type RolesUpdateToOneWithWhereWithoutUserRolesInput = {
    where?: RolesWhereInput
    data: XOR<RolesUpdateWithoutUserRolesInput, RolesUncheckedUpdateWithoutUserRolesInput>
  }

  export type RolesUpdateWithoutUserRolesInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedRolesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedRolesNestedInput
  }

  export type RolesUncheckedUpdateWithoutUserRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UsersUpsertWithoutUpdatedUserRolesInput = {
    update: XOR<UsersUpdateWithoutUpdatedUserRolesInput, UsersUncheckedUpdateWithoutUpdatedUserRolesInput>
    create: XOR<UsersCreateWithoutUpdatedUserRolesInput, UsersUncheckedCreateWithoutUpdatedUserRolesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedUserRolesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedUserRolesInput, UsersUncheckedUpdateWithoutUpdatedUserRolesInput>
  }

  export type UsersUpdateWithoutUpdatedUserRolesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedUserRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithoutUserRolesInput = {
    update: XOR<UsersUpdateWithoutUserRolesInput, UsersUncheckedUpdateWithoutUserRolesInput>
    create: XOR<UsersCreateWithoutUserRolesInput, UsersUncheckedCreateWithoutUserRolesInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUserRolesInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUserRolesInput, UsersUncheckedUpdateWithoutUserRolesInput>
  }

  export type UsersUpdateWithoutUserRolesInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUserRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type BookingsCreateWithoutCreatedByUserInput = {
    startDate?: Date | string | null
    endDate?: Date | string | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    listing?: ListingsCreateNestedOneWithoutBookingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedBookingsInput
    user?: UsersCreateNestedOneWithoutUserBookingsInput
  }

  export type BookingsUncheckedCreateWithoutCreatedByUserInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsCreateOrConnectWithoutCreatedByUserInput = {
    where: BookingsWhereUniqueInput
    create: XOR<BookingsCreateWithoutCreatedByUserInput, BookingsUncheckedCreateWithoutCreatedByUserInput>
  }

  export type BookingsCreateManyCreatedByUserInputEnvelope = {
    data: BookingsCreateManyCreatedByUserInput | BookingsCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type BookingsCreateWithoutUpdatedByUserInput = {
    startDate?: Date | string | null
    endDate?: Date | string | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedBookingsInput
    listing?: ListingsCreateNestedOneWithoutBookingsInput
    user?: UsersCreateNestedOneWithoutUserBookingsInput
  }

  export type BookingsUncheckedCreateWithoutUpdatedByUserInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type BookingsCreateOrConnectWithoutUpdatedByUserInput = {
    where: BookingsWhereUniqueInput
    create: XOR<BookingsCreateWithoutUpdatedByUserInput, BookingsUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type BookingsCreateManyUpdatedByUserInputEnvelope = {
    data: BookingsCreateManyUpdatedByUserInput | BookingsCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type BookingsCreateWithoutUserInput = {
    startDate?: Date | string | null
    endDate?: Date | string | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedBookingsInput
    listing?: ListingsCreateNestedOneWithoutBookingsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedBookingsInput
  }

  export type BookingsUncheckedCreateWithoutUserInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsCreateOrConnectWithoutUserInput = {
    where: BookingsWhereUniqueInput
    create: XOR<BookingsCreateWithoutUserInput, BookingsUncheckedCreateWithoutUserInput>
  }

  export type BookingsCreateManyUserInputEnvelope = {
    data: BookingsCreateManyUserInput | BookingsCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ListingImagesCreateWithoutCreatedByUserInput = {
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    listing?: ListingsCreateNestedOneWithoutImagesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingImagesInput
  }

  export type ListingImagesUncheckedCreateWithoutCreatedByUserInput = {
    id?: number
    listingId?: number | null
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesCreateOrConnectWithoutCreatedByUserInput = {
    where: ListingImagesWhereUniqueInput
    create: XOR<ListingImagesCreateWithoutCreatedByUserInput, ListingImagesUncheckedCreateWithoutCreatedByUserInput>
  }

  export type ListingImagesCreateManyCreatedByUserInputEnvelope = {
    data: ListingImagesCreateManyCreatedByUserInput | ListingImagesCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type ListingImagesCreateWithoutUpdatedByUserInput = {
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingImagesInput
    listing?: ListingsCreateNestedOneWithoutImagesInput
  }

  export type ListingImagesUncheckedCreateWithoutUpdatedByUserInput = {
    id?: number
    listingId?: number | null
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type ListingImagesCreateOrConnectWithoutUpdatedByUserInput = {
    where: ListingImagesWhereUniqueInput
    create: XOR<ListingImagesCreateWithoutUpdatedByUserInput, ListingImagesUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type ListingImagesCreateManyUpdatedByUserInputEnvelope = {
    data: ListingImagesCreateManyUpdatedByUserInput | ListingImagesCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type ListingsCreateWithoutCreatedByUserInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityCreateNestedManyWithoutListingInput
    bookings?: BookingsCreateNestedManyWithoutListingInput
    images?: ListingImagesCreateNestedManyWithoutListingInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedListingsInput
    reviews?: ReviewsCreateNestedManyWithoutListingInput
  }

  export type ListingsUncheckedCreateWithoutCreatedByUserInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityUncheckedCreateNestedManyWithoutListingInput
    bookings?: BookingsUncheckedCreateNestedManyWithoutListingInput
    images?: ListingImagesUncheckedCreateNestedManyWithoutListingInput
    reviews?: ReviewsUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsCreateOrConnectWithoutCreatedByUserInput = {
    where: ListingsWhereUniqueInput
    create: XOR<ListingsCreateWithoutCreatedByUserInput, ListingsUncheckedCreateWithoutCreatedByUserInput>
  }

  export type ListingsCreateManyCreatedByUserInputEnvelope = {
    data: ListingsCreateManyCreatedByUserInput | ListingsCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type ListingsCreateWithoutUpdatedByUserInput = {
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityCreateNestedManyWithoutListingInput
    bookings?: BookingsCreateNestedManyWithoutListingInput
    images?: ListingImagesCreateNestedManyWithoutListingInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedListingsInput
    reviews?: ReviewsCreateNestedManyWithoutListingInput
  }

  export type ListingsUncheckedCreateWithoutUpdatedByUserInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
    availabilities?: AvailabilityUncheckedCreateNestedManyWithoutListingInput
    bookings?: BookingsUncheckedCreateNestedManyWithoutListingInput
    images?: ListingImagesUncheckedCreateNestedManyWithoutListingInput
    reviews?: ReviewsUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingsCreateOrConnectWithoutUpdatedByUserInput = {
    where: ListingsWhereUniqueInput
    create: XOR<ListingsCreateWithoutUpdatedByUserInput, ListingsUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type ListingsCreateManyUpdatedByUserInputEnvelope = {
    data: ListingsCreateManyUpdatedByUserInput | ListingsCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type ReviewsCreateWithoutCreatedByUserInput = {
    content?: string | null
    rating?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    listing?: ListingsCreateNestedOneWithoutReviewsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedReviewsInput
    user?: UsersCreateNestedOneWithoutUserReviewsInput
  }

  export type ReviewsUncheckedCreateWithoutCreatedByUserInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsCreateOrConnectWithoutCreatedByUserInput = {
    where: ReviewsWhereUniqueInput
    create: XOR<ReviewsCreateWithoutCreatedByUserInput, ReviewsUncheckedCreateWithoutCreatedByUserInput>
  }

  export type ReviewsCreateManyCreatedByUserInputEnvelope = {
    data: ReviewsCreateManyCreatedByUserInput | ReviewsCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type ReviewsCreateWithoutUpdatedByUserInput = {
    content?: string | null
    rating?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedReviewsInput
    listing?: ListingsCreateNestedOneWithoutReviewsInput
    user?: UsersCreateNestedOneWithoutUserReviewsInput
  }

  export type ReviewsUncheckedCreateWithoutUpdatedByUserInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type ReviewsCreateOrConnectWithoutUpdatedByUserInput = {
    where: ReviewsWhereUniqueInput
    create: XOR<ReviewsCreateWithoutUpdatedByUserInput, ReviewsUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type ReviewsCreateManyUpdatedByUserInputEnvelope = {
    data: ReviewsCreateManyUpdatedByUserInput | ReviewsCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type ReviewsCreateWithoutUserInput = {
    content?: string | null
    rating?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedReviewsInput
    listing?: ListingsCreateNestedOneWithoutReviewsInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedReviewsInput
  }

  export type ReviewsUncheckedCreateWithoutUserInput = {
    id?: number
    content?: string | null
    rating?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsCreateOrConnectWithoutUserInput = {
    where: ReviewsWhereUniqueInput
    create: XOR<ReviewsCreateWithoutUserInput, ReviewsUncheckedCreateWithoutUserInput>
  }

  export type ReviewsCreateManyUserInputEnvelope = {
    data: ReviewsCreateManyUserInput | ReviewsCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RolesCreateWithoutCreatedByUserInput = {
    name?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedRolesInput
    userRoles?: UserRoleCreateNestedManyWithoutRoleInput
  }

  export type RolesUncheckedCreateWithoutCreatedByUserInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RolesCreateOrConnectWithoutCreatedByUserInput = {
    where: RolesWhereUniqueInput
    create: XOR<RolesCreateWithoutCreatedByUserInput, RolesUncheckedCreateWithoutCreatedByUserInput>
  }

  export type RolesCreateManyCreatedByUserInputEnvelope = {
    data: RolesCreateManyCreatedByUserInput | RolesCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type RolesCreateWithoutUpdatedByUserInput = {
    name?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedRolesInput
    userRoles?: UserRoleCreateNestedManyWithoutRoleInput
  }

  export type RolesUncheckedCreateWithoutUpdatedByUserInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RolesCreateOrConnectWithoutUpdatedByUserInput = {
    where: RolesWhereUniqueInput
    create: XOR<RolesCreateWithoutUpdatedByUserInput, RolesUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type RolesCreateManyUpdatedByUserInputEnvelope = {
    data: RolesCreateManyUpdatedByUserInput | RolesCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type UserRoleCreateWithoutCreatedByUserInput = {
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    role: RolesCreateNestedOneWithoutUserRolesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUserRolesInput
    user: UsersCreateNestedOneWithoutUserRolesInput
  }

  export type UserRoleUncheckedCreateWithoutCreatedByUserInput = {
    userId: number
    roleId: number
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleCreateOrConnectWithoutCreatedByUserInput = {
    where: UserRoleWhereUniqueInput
    create: XOR<UserRoleCreateWithoutCreatedByUserInput, UserRoleUncheckedCreateWithoutCreatedByUserInput>
  }

  export type UserRoleCreateManyCreatedByUserInputEnvelope = {
    data: UserRoleCreateManyCreatedByUserInput | UserRoleCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type UserRoleCreateWithoutUpdatedByUserInput = {
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedUserRolesInput
    role: RolesCreateNestedOneWithoutUserRolesInput
    user: UsersCreateNestedOneWithoutUserRolesInput
  }

  export type UserRoleUncheckedCreateWithoutUpdatedByUserInput = {
    userId: number
    roleId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type UserRoleCreateOrConnectWithoutUpdatedByUserInput = {
    where: UserRoleWhereUniqueInput
    create: XOR<UserRoleCreateWithoutUpdatedByUserInput, UserRoleUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type UserRoleCreateManyUpdatedByUserInputEnvelope = {
    data: UserRoleCreateManyUpdatedByUserInput | UserRoleCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type UserRoleCreateWithoutUserInput = {
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    createdByUser?: UsersCreateNestedOneWithoutCreatedUserRolesInput
    role: RolesCreateNestedOneWithoutUserRolesInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUserRolesInput
  }

  export type UserRoleUncheckedCreateWithoutUserInput = {
    roleId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleCreateOrConnectWithoutUserInput = {
    where: UserRoleWhereUniqueInput
    create: XOR<UserRoleCreateWithoutUserInput, UserRoleUncheckedCreateWithoutUserInput>
  }

  export type UserRoleCreateManyUserInputEnvelope = {
    data: UserRoleCreateManyUserInput | UserRoleCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type UsersCreateWithoutCreatedUsersInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedUsersInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedUsersInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedUsersInput, UsersUncheckedCreateWithoutCreatedUsersInput>
  }

  export type UsersCreateWithoutCreatedByUserInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutCreatedByUserInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutCreatedByUserInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutCreatedByUserInput, UsersUncheckedCreateWithoutCreatedByUserInput>
  }

  export type UsersCreateManyCreatedByUserInputEnvelope = {
    data: UsersCreateManyCreatedByUserInput | UsersCreateManyCreatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type UsersCreateWithoutUpdatedUsersInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedUsersInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedUsersInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedUsersInput, UsersUncheckedCreateWithoutUpdatedUsersInput>
  }

  export type UsersCreateWithoutUpdatedByUserInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutUpdatedByUserInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutUpdatedByUserInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutUpdatedByUserInput, UsersUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type UsersCreateManyUpdatedByUserInputEnvelope = {
    data: UsersCreateManyUpdatedByUserInput | UsersCreateManyUpdatedByUserInput[]
    skipDuplicates?: boolean
  }

  export type RefreshTokenCreateWithoutUserInput = {
    token: string
    createdAt?: Date | string
  }

  export type RefreshTokenUncheckedCreateWithoutUserInput = {
    id?: number
    token: string
    createdAt?: Date | string
  }

  export type RefreshTokenCreateOrConnectWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput>
  }

  export type RefreshTokenCreateManyUserInputEnvelope = {
    data: RefreshTokenCreateManyUserInput | RefreshTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ResetTokenCreateWithoutUserInput = {
    token: string
    createdAt?: Date | string
  }

  export type ResetTokenUncheckedCreateWithoutUserInput = {
    id?: number
    token: string
    createdAt?: Date | string
  }

  export type ResetTokenCreateOrConnectWithoutUserInput = {
    where: ResetTokenWhereUniqueInput
    create: XOR<ResetTokenCreateWithoutUserInput, ResetTokenUncheckedCreateWithoutUserInput>
  }

  export type ResetTokenCreateManyUserInputEnvelope = {
    data: ResetTokenCreateManyUserInput | ResetTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type BookingsUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: BookingsWhereUniqueInput
    update: XOR<BookingsUpdateWithoutCreatedByUserInput, BookingsUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<BookingsCreateWithoutCreatedByUserInput, BookingsUncheckedCreateWithoutCreatedByUserInput>
  }

  export type BookingsUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: BookingsWhereUniqueInput
    data: XOR<BookingsUpdateWithoutCreatedByUserInput, BookingsUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type BookingsUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: BookingsScalarWhereInput
    data: XOR<BookingsUpdateManyMutationInput, BookingsUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type BookingsUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: BookingsWhereUniqueInput
    update: XOR<BookingsUpdateWithoutUpdatedByUserInput, BookingsUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<BookingsCreateWithoutUpdatedByUserInput, BookingsUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type BookingsUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: BookingsWhereUniqueInput
    data: XOR<BookingsUpdateWithoutUpdatedByUserInput, BookingsUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type BookingsUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: BookingsScalarWhereInput
    data: XOR<BookingsUpdateManyMutationInput, BookingsUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type BookingsUpsertWithWhereUniqueWithoutUserInput = {
    where: BookingsWhereUniqueInput
    update: XOR<BookingsUpdateWithoutUserInput, BookingsUncheckedUpdateWithoutUserInput>
    create: XOR<BookingsCreateWithoutUserInput, BookingsUncheckedCreateWithoutUserInput>
  }

  export type BookingsUpdateWithWhereUniqueWithoutUserInput = {
    where: BookingsWhereUniqueInput
    data: XOR<BookingsUpdateWithoutUserInput, BookingsUncheckedUpdateWithoutUserInput>
  }

  export type BookingsUpdateManyWithWhereWithoutUserInput = {
    where: BookingsScalarWhereInput
    data: XOR<BookingsUpdateManyMutationInput, BookingsUncheckedUpdateManyWithoutUserInput>
  }

  export type ListingImagesUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: ListingImagesWhereUniqueInput
    update: XOR<ListingImagesUpdateWithoutCreatedByUserInput, ListingImagesUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<ListingImagesCreateWithoutCreatedByUserInput, ListingImagesUncheckedCreateWithoutCreatedByUserInput>
  }

  export type ListingImagesUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: ListingImagesWhereUniqueInput
    data: XOR<ListingImagesUpdateWithoutCreatedByUserInput, ListingImagesUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type ListingImagesUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: ListingImagesScalarWhereInput
    data: XOR<ListingImagesUpdateManyMutationInput, ListingImagesUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type ListingImagesUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: ListingImagesWhereUniqueInput
    update: XOR<ListingImagesUpdateWithoutUpdatedByUserInput, ListingImagesUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<ListingImagesCreateWithoutUpdatedByUserInput, ListingImagesUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type ListingImagesUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: ListingImagesWhereUniqueInput
    data: XOR<ListingImagesUpdateWithoutUpdatedByUserInput, ListingImagesUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type ListingImagesUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: ListingImagesScalarWhereInput
    data: XOR<ListingImagesUpdateManyMutationInput, ListingImagesUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type ListingsUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: ListingsWhereUniqueInput
    update: XOR<ListingsUpdateWithoutCreatedByUserInput, ListingsUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<ListingsCreateWithoutCreatedByUserInput, ListingsUncheckedCreateWithoutCreatedByUserInput>
  }

  export type ListingsUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: ListingsWhereUniqueInput
    data: XOR<ListingsUpdateWithoutCreatedByUserInput, ListingsUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type ListingsUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: ListingsScalarWhereInput
    data: XOR<ListingsUpdateManyMutationInput, ListingsUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type ListingsScalarWhereInput = {
    AND?: ListingsScalarWhereInput | ListingsScalarWhereInput[]
    OR?: ListingsScalarWhereInput[]
    NOT?: ListingsScalarWhereInput | ListingsScalarWhereInput[]
    id?: IntFilter<"Listings"> | number
    userId?: IntFilter<"Listings"> | number
    title?: StringFilter<"Listings"> | string
    description?: StringNullableFilter<"Listings"> | string | null
    price?: DecimalFilter<"Listings"> | Decimal | DecimalJsLike | number | string
    status?: EnumlistingstatusNullableFilter<"Listings"> | $Enums.listingstatus | null
    createdAt?: DateTimeNullableFilter<"Listings"> | Date | string | null
    createdBy?: IntNullableFilter<"Listings"> | number | null
    updatedAt?: DateTimeNullableFilter<"Listings"> | Date | string | null
    updatedBy?: IntNullableFilter<"Listings"> | number | null
    address?: StringNullableFilter<"Listings"> | string | null
    city?: StringNullableFilter<"Listings"> | string | null
    country?: StringNullableFilter<"Listings"> | string | null
    propertytype?: EnumpropertytypeNullableFilter<"Listings"> | $Enums.propertytype | null
    area?: DecimalNullableFilter<"Listings"> | Decimal | DecimalJsLike | number | string | null
    capacity?: IntNullableFilter<"Listings"> | number | null
  }

  export type ListingsUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: ListingsWhereUniqueInput
    update: XOR<ListingsUpdateWithoutUpdatedByUserInput, ListingsUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<ListingsCreateWithoutUpdatedByUserInput, ListingsUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type ListingsUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: ListingsWhereUniqueInput
    data: XOR<ListingsUpdateWithoutUpdatedByUserInput, ListingsUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type ListingsUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: ListingsScalarWhereInput
    data: XOR<ListingsUpdateManyMutationInput, ListingsUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type ReviewsUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: ReviewsWhereUniqueInput
    update: XOR<ReviewsUpdateWithoutCreatedByUserInput, ReviewsUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<ReviewsCreateWithoutCreatedByUserInput, ReviewsUncheckedCreateWithoutCreatedByUserInput>
  }

  export type ReviewsUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: ReviewsWhereUniqueInput
    data: XOR<ReviewsUpdateWithoutCreatedByUserInput, ReviewsUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type ReviewsUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: ReviewsScalarWhereInput
    data: XOR<ReviewsUpdateManyMutationInput, ReviewsUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type ReviewsUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: ReviewsWhereUniqueInput
    update: XOR<ReviewsUpdateWithoutUpdatedByUserInput, ReviewsUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<ReviewsCreateWithoutUpdatedByUserInput, ReviewsUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type ReviewsUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: ReviewsWhereUniqueInput
    data: XOR<ReviewsUpdateWithoutUpdatedByUserInput, ReviewsUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type ReviewsUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: ReviewsScalarWhereInput
    data: XOR<ReviewsUpdateManyMutationInput, ReviewsUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type ReviewsUpsertWithWhereUniqueWithoutUserInput = {
    where: ReviewsWhereUniqueInput
    update: XOR<ReviewsUpdateWithoutUserInput, ReviewsUncheckedUpdateWithoutUserInput>
    create: XOR<ReviewsCreateWithoutUserInput, ReviewsUncheckedCreateWithoutUserInput>
  }

  export type ReviewsUpdateWithWhereUniqueWithoutUserInput = {
    where: ReviewsWhereUniqueInput
    data: XOR<ReviewsUpdateWithoutUserInput, ReviewsUncheckedUpdateWithoutUserInput>
  }

  export type ReviewsUpdateManyWithWhereWithoutUserInput = {
    where: ReviewsScalarWhereInput
    data: XOR<ReviewsUpdateManyMutationInput, ReviewsUncheckedUpdateManyWithoutUserInput>
  }

  export type RolesUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: RolesWhereUniqueInput
    update: XOR<RolesUpdateWithoutCreatedByUserInput, RolesUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<RolesCreateWithoutCreatedByUserInput, RolesUncheckedCreateWithoutCreatedByUserInput>
  }

  export type RolesUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: RolesWhereUniqueInput
    data: XOR<RolesUpdateWithoutCreatedByUserInput, RolesUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type RolesUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: RolesScalarWhereInput
    data: XOR<RolesUpdateManyMutationInput, RolesUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type RolesScalarWhereInput = {
    AND?: RolesScalarWhereInput | RolesScalarWhereInput[]
    OR?: RolesScalarWhereInput[]
    NOT?: RolesScalarWhereInput | RolesScalarWhereInput[]
    id?: IntFilter<"Roles"> | number
    name?: StringNullableFilter<"Roles"> | string | null
    createdAt?: DateTimeNullableFilter<"Roles"> | Date | string | null
    createdBy?: IntNullableFilter<"Roles"> | number | null
    updatedAt?: DateTimeNullableFilter<"Roles"> | Date | string | null
    updatedBy?: IntNullableFilter<"Roles"> | number | null
  }

  export type RolesUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: RolesWhereUniqueInput
    update: XOR<RolesUpdateWithoutUpdatedByUserInput, RolesUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<RolesCreateWithoutUpdatedByUserInput, RolesUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type RolesUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: RolesWhereUniqueInput
    data: XOR<RolesUpdateWithoutUpdatedByUserInput, RolesUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type RolesUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: RolesScalarWhereInput
    data: XOR<RolesUpdateManyMutationInput, RolesUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type UserRoleUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: UserRoleWhereUniqueInput
    update: XOR<UserRoleUpdateWithoutCreatedByUserInput, UserRoleUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<UserRoleCreateWithoutCreatedByUserInput, UserRoleUncheckedCreateWithoutCreatedByUserInput>
  }

  export type UserRoleUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: UserRoleWhereUniqueInput
    data: XOR<UserRoleUpdateWithoutCreatedByUserInput, UserRoleUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type UserRoleUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: UserRoleScalarWhereInput
    data: XOR<UserRoleUpdateManyMutationInput, UserRoleUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type UserRoleUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: UserRoleWhereUniqueInput
    update: XOR<UserRoleUpdateWithoutUpdatedByUserInput, UserRoleUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<UserRoleCreateWithoutUpdatedByUserInput, UserRoleUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type UserRoleUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: UserRoleWhereUniqueInput
    data: XOR<UserRoleUpdateWithoutUpdatedByUserInput, UserRoleUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type UserRoleUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: UserRoleScalarWhereInput
    data: XOR<UserRoleUpdateManyMutationInput, UserRoleUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type UserRoleUpsertWithWhereUniqueWithoutUserInput = {
    where: UserRoleWhereUniqueInput
    update: XOR<UserRoleUpdateWithoutUserInput, UserRoleUncheckedUpdateWithoutUserInput>
    create: XOR<UserRoleCreateWithoutUserInput, UserRoleUncheckedCreateWithoutUserInput>
  }

  export type UserRoleUpdateWithWhereUniqueWithoutUserInput = {
    where: UserRoleWhereUniqueInput
    data: XOR<UserRoleUpdateWithoutUserInput, UserRoleUncheckedUpdateWithoutUserInput>
  }

  export type UserRoleUpdateManyWithWhereWithoutUserInput = {
    where: UserRoleScalarWhereInput
    data: XOR<UserRoleUpdateManyMutationInput, UserRoleUncheckedUpdateManyWithoutUserInput>
  }

  export type UsersUpsertWithoutCreatedUsersInput = {
    update: XOR<UsersUpdateWithoutCreatedUsersInput, UsersUncheckedUpdateWithoutCreatedUsersInput>
    create: XOR<UsersCreateWithoutCreatedUsersInput, UsersUncheckedCreateWithoutCreatedUsersInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutCreatedUsersInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutCreatedUsersInput, UsersUncheckedUpdateWithoutCreatedUsersInput>
  }

  export type UsersUpdateWithoutCreatedUsersInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: UsersWhereUniqueInput
    update: XOR<UsersUpdateWithoutCreatedByUserInput, UsersUncheckedUpdateWithoutCreatedByUserInput>
    create: XOR<UsersCreateWithoutCreatedByUserInput, UsersUncheckedCreateWithoutCreatedByUserInput>
  }

  export type UsersUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: UsersWhereUniqueInput
    data: XOR<UsersUpdateWithoutCreatedByUserInput, UsersUncheckedUpdateWithoutCreatedByUserInput>
  }

  export type UsersUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: UsersScalarWhereInput
    data: XOR<UsersUpdateManyMutationInput, UsersUncheckedUpdateManyWithoutCreatedByUserInput>
  }

  export type UsersScalarWhereInput = {
    AND?: UsersScalarWhereInput | UsersScalarWhereInput[]
    OR?: UsersScalarWhereInput[]
    NOT?: UsersScalarWhereInput | UsersScalarWhereInput[]
    id?: IntFilter<"Users"> | number
    name?: StringFilter<"Users"> | string
    email?: StringFilter<"Users"> | string
    password?: StringFilter<"Users"> | string
    profilePicture?: StringNullableFilter<"Users"> | string | null
    createdAt?: DateTimeNullableFilter<"Users"> | Date | string | null
    createdBy?: IntNullableFilter<"Users"> | number | null
    updatedAt?: DateTimeNullableFilter<"Users"> | Date | string | null
    updatedBy?: IntNullableFilter<"Users"> | number | null
  }

  export type UsersUpsertWithoutUpdatedUsersInput = {
    update: XOR<UsersUpdateWithoutUpdatedUsersInput, UsersUncheckedUpdateWithoutUpdatedUsersInput>
    create: XOR<UsersCreateWithoutUpdatedUsersInput, UsersUncheckedCreateWithoutUpdatedUsersInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutUpdatedUsersInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutUpdatedUsersInput, UsersUncheckedUpdateWithoutUpdatedUsersInput>
  }

  export type UsersUpdateWithoutUpdatedUsersInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUpsertWithWhereUniqueWithoutUpdatedByUserInput = {
    where: UsersWhereUniqueInput
    update: XOR<UsersUpdateWithoutUpdatedByUserInput, UsersUncheckedUpdateWithoutUpdatedByUserInput>
    create: XOR<UsersCreateWithoutUpdatedByUserInput, UsersUncheckedCreateWithoutUpdatedByUserInput>
  }

  export type UsersUpdateWithWhereUniqueWithoutUpdatedByUserInput = {
    where: UsersWhereUniqueInput
    data: XOR<UsersUpdateWithoutUpdatedByUserInput, UsersUncheckedUpdateWithoutUpdatedByUserInput>
  }

  export type UsersUpdateManyWithWhereWithoutUpdatedByUserInput = {
    where: UsersScalarWhereInput
    data: XOR<UsersUpdateManyMutationInput, UsersUncheckedUpdateManyWithoutUpdatedByUserInput>
  }

  export type RefreshTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    update: XOR<RefreshTokenUpdateWithoutUserInput, RefreshTokenUncheckedUpdateWithoutUserInput>
    create: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput>
  }

  export type RefreshTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    data: XOR<RefreshTokenUpdateWithoutUserInput, RefreshTokenUncheckedUpdateWithoutUserInput>
  }

  export type RefreshTokenUpdateManyWithWhereWithoutUserInput = {
    where: RefreshTokenScalarWhereInput
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type RefreshTokenScalarWhereInput = {
    AND?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    OR?: RefreshTokenScalarWhereInput[]
    NOT?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    id?: IntFilter<"RefreshToken"> | number
    token?: StringFilter<"RefreshToken"> | string
    userId?: IntFilter<"RefreshToken"> | number
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
  }

  export type ResetTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: ResetTokenWhereUniqueInput
    update: XOR<ResetTokenUpdateWithoutUserInput, ResetTokenUncheckedUpdateWithoutUserInput>
    create: XOR<ResetTokenCreateWithoutUserInput, ResetTokenUncheckedCreateWithoutUserInput>
  }

  export type ResetTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: ResetTokenWhereUniqueInput
    data: XOR<ResetTokenUpdateWithoutUserInput, ResetTokenUncheckedUpdateWithoutUserInput>
  }

  export type ResetTokenUpdateManyWithWhereWithoutUserInput = {
    where: ResetTokenScalarWhereInput
    data: XOR<ResetTokenUpdateManyMutationInput, ResetTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type ResetTokenScalarWhereInput = {
    AND?: ResetTokenScalarWhereInput | ResetTokenScalarWhereInput[]
    OR?: ResetTokenScalarWhereInput[]
    NOT?: ResetTokenScalarWhereInput | ResetTokenScalarWhereInput[]
    id?: IntFilter<"ResetToken"> | number
    token?: StringFilter<"ResetToken"> | string
    userId?: IntFilter<"ResetToken"> | number
    createdAt?: DateTimeFilter<"ResetToken"> | Date | string
  }

  export type UsersCreateWithoutRefreshTokenInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    resetToken?: ResetTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutRefreshTokenInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    resetToken?: ResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutRefreshTokenInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutRefreshTokenInput, UsersUncheckedCreateWithoutRefreshTokenInput>
  }

  export type UsersUpsertWithoutRefreshTokenInput = {
    update: XOR<UsersUpdateWithoutRefreshTokenInput, UsersUncheckedUpdateWithoutRefreshTokenInput>
    create: XOR<UsersCreateWithoutRefreshTokenInput, UsersUncheckedCreateWithoutRefreshTokenInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutRefreshTokenInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutRefreshTokenInput, UsersUncheckedUpdateWithoutRefreshTokenInput>
  }

  export type UsersUpdateWithoutRefreshTokenInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutRefreshTokenInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersCreateWithoutResetTokenInput = {
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    createdBookings?: BookingsCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsCreateNestedManyWithoutUserInput
    createdRoles?: RolesCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleCreateNestedManyWithoutUserInput
    createdByUser?: UsersCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UsersCreateNestedManyWithoutCreatedByUserInput
    updatedByUser?: UsersCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UsersCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenCreateNestedManyWithoutUserInput
  }

  export type UsersUncheckedCreateWithoutResetTokenInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    createdBookings?: BookingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedBookings?: BookingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userBookings?: BookingsUncheckedCreateNestedManyWithoutUserInput
    createdListingImages?: ListingImagesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListingImages?: ListingImagesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdListings?: ListingsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedListings?: ListingsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdReviews?: ReviewsUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedReviews?: ReviewsUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userReviews?: ReviewsUncheckedCreateNestedManyWithoutUserInput
    createdRoles?: RolesUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedRoles?: RolesUncheckedCreateNestedManyWithoutUpdatedByUserInput
    createdUserRoles?: UserRoleUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUserRoles?: UserRoleUncheckedCreateNestedManyWithoutUpdatedByUserInput
    userRoles?: UserRoleUncheckedCreateNestedManyWithoutUserInput
    createdUsers?: UsersUncheckedCreateNestedManyWithoutCreatedByUserInput
    updatedUsers?: UsersUncheckedCreateNestedManyWithoutUpdatedByUserInput
    refreshToken?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UsersCreateOrConnectWithoutResetTokenInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutResetTokenInput, UsersUncheckedCreateWithoutResetTokenInput>
  }

  export type UsersUpsertWithoutResetTokenInput = {
    update: XOR<UsersUpdateWithoutResetTokenInput, UsersUncheckedUpdateWithoutResetTokenInput>
    create: XOR<UsersCreateWithoutResetTokenInput, UsersUncheckedCreateWithoutResetTokenInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutResetTokenInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutResetTokenInput, UsersUncheckedUpdateWithoutResetTokenInput>
  }

  export type UsersUpdateWithoutResetTokenInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutResetTokenInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserRoleCreateManyRoleInput = {
    userId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleUpdateWithoutRoleInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedUserRolesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUserRolesNestedInput
    user?: UsersUpdateOneRequiredWithoutUserRolesNestedInput
  }

  export type UserRoleUncheckedUpdateWithoutRoleInput = {
    userId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserRoleUncheckedUpdateManyWithoutRoleInput = {
    userId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AvailabilityCreateManyListingInput = {
    id?: number
    startDate: Date | string
    endDate: Date | string
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsCreateManyListingInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesCreateManyListingInput = {
    id?: number
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsCreateManyListingInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type AvailabilityUpdateWithoutListingInput = {
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AvailabilityUncheckedUpdateWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AvailabilityUncheckedUpdateManyWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsUpdateWithoutListingInput = {
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedBookingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedBookingsNestedInput
    user?: UsersUpdateOneWithoutUserBookingsNestedInput
  }

  export type BookingsUncheckedUpdateWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsUncheckedUpdateManyWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesUpdateWithoutListingInput = {
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedListingImagesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingImagesNestedInput
  }

  export type ListingImagesUncheckedUpdateWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesUncheckedUpdateManyWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsUpdateWithoutListingInput = {
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedReviewsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedReviewsNestedInput
    user?: UsersUpdateOneWithoutUserReviewsNestedInput
  }

  export type ReviewsUncheckedUpdateWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsUncheckedUpdateManyWithoutListingInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsCreateManyCreatedByUserInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type BookingsCreateManyUpdatedByUserInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    userId?: number | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type BookingsCreateManyUserInput = {
    id?: number
    startDate?: Date | string | null
    endDate?: Date | string | null
    listingId?: number | null
    status?: $Enums.bookingstatus | null
    bookingDate?: Date | string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesCreateManyCreatedByUserInput = {
    id?: number
    listingId?: number | null
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ListingImagesCreateManyUpdatedByUserInput = {
    id?: number
    listingId?: number | null
    url?: string | null
    description?: string | null
    order?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type ListingsCreateManyCreatedByUserInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
  }

  export type ListingsCreateManyUpdatedByUserInput = {
    id?: number
    userId: number
    title: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    status?: $Enums.listingstatus | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    address?: string | null
    city?: string | null
    country?: string | null
    propertytype?: $Enums.propertytype | null
    area?: Decimal | DecimalJsLike | number | string | null
    capacity?: number | null
  }

  export type ReviewsCreateManyCreatedByUserInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type ReviewsCreateManyUpdatedByUserInput = {
    id?: number
    content?: string | null
    rating?: number | null
    userId?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type ReviewsCreateManyUserInput = {
    id?: number
    content?: string | null
    rating?: number | null
    listingId?: number | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type RolesCreateManyCreatedByUserInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type RolesCreateManyUpdatedByUserInput = {
    id?: number
    name?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type UserRoleCreateManyCreatedByUserInput = {
    userId: number
    roleId: number
    dateCreation?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UserRoleCreateManyUpdatedByUserInput = {
    userId: number
    roleId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type UserRoleCreateManyUserInput = {
    roleId: number
    dateCreation?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UsersCreateManyCreatedByUserInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
    updatedBy?: number | null
  }

  export type UsersCreateManyUpdatedByUserInput = {
    id?: number
    name: string
    email: string
    password: string
    profilePicture?: string | null
    createdAt?: Date | string | null
    createdBy?: number | null
    updatedAt?: Date | string | null
  }

  export type RefreshTokenCreateManyUserInput = {
    id?: number
    token: string
    createdAt?: Date | string
  }

  export type ResetTokenCreateManyUserInput = {
    id?: number
    token: string
    createdAt?: Date | string
  }

  export type BookingsUpdateWithoutCreatedByUserInput = {
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    listing?: ListingsUpdateOneWithoutBookingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedBookingsNestedInput
    user?: UsersUpdateOneWithoutUserBookingsNestedInput
  }

  export type BookingsUncheckedUpdateWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsUpdateWithoutUpdatedByUserInput = {
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedBookingsNestedInput
    listing?: ListingsUpdateOneWithoutBookingsNestedInput
    user?: UsersUpdateOneWithoutUserBookingsNestedInput
  }

  export type BookingsUncheckedUpdateWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BookingsUncheckedUpdateManyWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BookingsUpdateWithoutUserInput = {
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedBookingsNestedInput
    listing?: ListingsUpdateOneWithoutBookingsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedBookingsNestedInput
  }

  export type BookingsUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BookingsUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: NullableEnumbookingstatusFieldUpdateOperationsInput | $Enums.bookingstatus | null
    bookingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesUpdateWithoutCreatedByUserInput = {
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    listing?: ListingsUpdateOneWithoutImagesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingImagesNestedInput
  }

  export type ListingImagesUncheckedUpdateWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingImagesUpdateWithoutUpdatedByUserInput = {
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedListingImagesNestedInput
    listing?: ListingsUpdateOneWithoutImagesNestedInput
  }

  export type ListingImagesUncheckedUpdateWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ListingImagesUncheckedUpdateManyWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    order?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ListingsUpdateWithoutCreatedByUserInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUpdateManyWithoutListingNestedInput
    bookings?: BookingsUpdateManyWithoutListingNestedInput
    images?: ListingImagesUpdateManyWithoutListingNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedListingsNestedInput
    reviews?: ReviewsUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUncheckedUpdateManyWithoutListingNestedInput
    bookings?: BookingsUncheckedUpdateManyWithoutListingNestedInput
    images?: ListingImagesUncheckedUpdateManyWithoutListingNestedInput
    reviews?: ReviewsUncheckedUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ListingsUpdateWithoutUpdatedByUserInput = {
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUpdateManyWithoutListingNestedInput
    bookings?: BookingsUpdateManyWithoutListingNestedInput
    images?: ListingImagesUpdateManyWithoutListingNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedListingsNestedInput
    reviews?: ReviewsUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
    availabilities?: AvailabilityUncheckedUpdateManyWithoutListingNestedInput
    bookings?: BookingsUncheckedUpdateManyWithoutListingNestedInput
    images?: ListingImagesUncheckedUpdateManyWithoutListingNestedInput
    reviews?: ReviewsUncheckedUpdateManyWithoutListingNestedInput
  }

  export type ListingsUncheckedUpdateManyWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: NullableEnumlistingstatusFieldUpdateOperationsInput | $Enums.listingstatus | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    propertytype?: NullableEnumpropertytypeFieldUpdateOperationsInput | $Enums.propertytype | null
    area?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    capacity?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsUpdateWithoutCreatedByUserInput = {
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    listing?: ListingsUpdateOneWithoutReviewsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedReviewsNestedInput
    user?: UsersUpdateOneWithoutUserReviewsNestedInput
  }

  export type ReviewsUncheckedUpdateWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsUpdateWithoutUpdatedByUserInput = {
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedReviewsNestedInput
    listing?: ListingsUpdateOneWithoutReviewsNestedInput
    user?: UsersUpdateOneWithoutUserReviewsNestedInput
  }

  export type ReviewsUncheckedUpdateWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewsUncheckedUpdateManyWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewsUpdateWithoutUserInput = {
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedReviewsNestedInput
    listing?: ListingsUpdateOneWithoutReviewsNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedReviewsNestedInput
  }

  export type ReviewsUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReviewsUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableIntFieldUpdateOperationsInput | number | null
    listingId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RolesUpdateWithoutCreatedByUserInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedByUser?: UsersUpdateOneWithoutUpdatedRolesNestedInput
    userRoles?: UserRoleUpdateManyWithoutRoleNestedInput
  }

  export type RolesUncheckedUpdateWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    userRoles?: UserRoleUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RolesUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RolesUpdateWithoutUpdatedByUserInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedRolesNestedInput
    userRoles?: UserRoleUpdateManyWithoutRoleNestedInput
  }

  export type RolesUncheckedUpdateWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userRoles?: UserRoleUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RolesUncheckedUpdateManyWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserRoleUpdateWithoutCreatedByUserInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    role?: RolesUpdateOneRequiredWithoutUserRolesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUserRolesNestedInput
    user?: UsersUpdateOneRequiredWithoutUserRolesNestedInput
  }

  export type UserRoleUncheckedUpdateWithoutCreatedByUserInput = {
    userId?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserRoleUncheckedUpdateManyWithoutCreatedByUserInput = {
    userId?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserRoleUpdateWithoutUpdatedByUserInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedUserRolesNestedInput
    role?: RolesUpdateOneRequiredWithoutUserRolesNestedInput
    user?: UsersUpdateOneRequiredWithoutUserRolesNestedInput
  }

  export type UserRoleUncheckedUpdateWithoutUpdatedByUserInput = {
    userId?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserRoleUncheckedUpdateManyWithoutUpdatedByUserInput = {
    userId?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserRoleUpdateWithoutUserInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByUser?: UsersUpdateOneWithoutCreatedUserRolesNestedInput
    role?: RolesUpdateOneRequiredWithoutUserRolesNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUserRolesNestedInput
  }

  export type UserRoleUncheckedUpdateWithoutUserInput = {
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserRoleUncheckedUpdateManyWithoutUserInput = {
    roleId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UsersUpdateWithoutCreatedByUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedByUser?: UsersUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedBy?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UsersUpdateWithoutUpdatedByUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUpdateManyWithoutUserNestedInput
    createdByUser?: UsersUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UsersUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBookings?: BookingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedBookings?: BookingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userBookings?: BookingsUncheckedUpdateManyWithoutUserNestedInput
    createdListingImages?: ListingImagesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListingImages?: ListingImagesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdListings?: ListingsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedListings?: ListingsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdReviews?: ReviewsUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedReviews?: ReviewsUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userReviews?: ReviewsUncheckedUpdateManyWithoutUserNestedInput
    createdRoles?: RolesUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedRoles?: RolesUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    createdUserRoles?: UserRoleUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUserRoles?: UserRoleUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    userRoles?: UserRoleUncheckedUpdateManyWithoutUserNestedInput
    createdUsers?: UsersUncheckedUpdateManyWithoutCreatedByUserNestedInput
    updatedUsers?: UsersUncheckedUpdateManyWithoutUpdatedByUserNestedInput
    refreshToken?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    resetToken?: ResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UsersUncheckedUpdateManyWithoutUpdatedByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    profilePicture?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RefreshTokenUpdateWithoutUserInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResetTokenUpdateWithoutUserInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResetTokenUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResetTokenUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}