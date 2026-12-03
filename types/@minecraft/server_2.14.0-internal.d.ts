import * as common from "@minecraft/common";

export enum AimAssistTargetMode {
   Angle = "Angle",
   Distance = "Distance",
}
export enum BlockComponentTypes {
   ClimbableProperties = "minecraft:climbable",
   DynamicProperties = "minecraft:dynamic_properties",
   EntityStorage = "minecraft:entity_storage",
   Flammable = "minecraft:flammable",
   FluidContainer = "minecraft:fluid_container",
   Instrument = "minecraft:instrument_sound",
   Inventory = "minecraft:inventory",
   ItemFrame = "minecraft:item_frame",
   MapColor = "minecraft:map_color",
   Movable = "minecraft:movable",
   Piston = "minecraft:piston",
   PrecipitationInteractions = "minecraft:precipitation_interactions",
   RecipeCrafting = "minecraft:recipe_crafting",
   RecipeProcessing = "minecraft:recipe_processing",
   RecordPlayer = "minecraft:record_player",
   RedstoneProducer = "minecraft:redstone_producer",
   Sign = "minecraft:sign",
   VibrationProperties = "minecraft:vibration_properties",
}
export enum BlockPistonState {
   Expanded = "Expanded",
   Expanding = "Expanding",
   Retracted = "Retracted",
   Retracting = "Retracting",
}
export enum BlockVolumeIntersection {
   Contains = 1,
   Disjoint = 0,
   Intersects = 2,
}
export enum BookErrorReason {
   ExceedsMaxPageLength = "ExceedsMaxPageLength",
   ExceedsMaxPages = "ExceedsMaxPages",
   ExceedsTitleLength = "ExceedsTitleLength",
}
export enum ButtonState {
   Pressed = "Pressed",
   Released = "Released",
}
export enum CameraShakeType {
   Positional = "Positional",
   Rotational = "Rotational",
}
export enum CloneMode {
   Copy = 0,
   ForceCopy = 1,
   Move = 2,
}
export enum CommandPermissionLevel {
   Admin = 2,
   Any = 0,
   GameDirectors = 1,
   Host = 3,
   Owner = 4,
}
export enum ContainerRulesErrorReason {
   BannedItem = "BannedItem",
   NestedStorageItem = "NestedStorageItem",
   NotAllowedItem = "NotAllowedItem",
   OverWeightLimit = "OverWeightLimit",
   ZeroWeightItem = "ZeroWeightItem",
}
export enum ControlScheme {
   CameraRelative = "CameraRelative",
   CameraRelativeStrafe = "CameraRelativeStrafe",
   LockedPlayerRelativeStrafe = "LockedPlayerRelativeStrafe",
   PlayerRelative = "PlayerRelative",
   PlayerRelativeStrafe = "PlayerRelativeStrafe",
}
export enum CustomCommandErrorReason {
   AlreadyRegistered = "AlreadyRegistered",
   EnumDependencyMissing = "EnumDependencyMissing",
   NamespaceMismatch = "NamespaceMismatch",
   ParameterLimit = "ParameterLimit",
   RegistryInvalid = "RegistryInvalid",
   RegistryReadOnly = "RegistryReadOnly",
   UnexpectedEnumName = "UnexpectedEnumName",
}
export enum CustomCommandParamType {
   BlockType = "BlockType",
   Boolean = "Boolean",
   EntitySelector = "EntitySelector",
   EntityType = "EntityType",
   Enum = "Enum",
   Float = "Float",
   Integer = "Integer",
   ItemType = "ItemType",
   Location = "Location",
   PlayerSelector = "PlayerSelector",
   String = "String",
}
export enum CustomCommandSource {
   Block = "Block",
   Entity = "Entity",
   NPCDialogue = "NPCDialogue",
   Server = "Server",
}
export enum CustomCommandStatus {
   Failure = 1,
   Success = 0,
}
export enum CustomComponentNameErrorReason {
   DisallowedNamespace = 2,
   NoNamespace = 1,
}
export enum Difficulty {
   Easy = "Easy",
   Hard = "Hard",
   Normal = "Normal",
   Peaceful = "Peaceful",
}
export enum Direction {
   Down = "Down",
   East = "East",
   North = "North",
   South = "South",
   Up = "Up",
   West = "West",
}
export enum DisplaySlotId {
   BelowName = "BelowName",
   List = "List",
   Sidebar = "Sidebar",
}
export enum DyeColor {
   Black = "Black",
   Blue = "Blue",
   Brown = "Brown",
   Cyan = "Cyan",
   Gray = "Gray",
   Green = "Green",
   LightBlue = "LightBlue",
   Lime = "Lime",
   Magenta = "Magenta",
   Orange = "Orange",
   Pink = "Pink",
   Purple = "Purple",
   Red = "Red",
   Silver = "Silver",
   White = "White",
   Yellow = "Yellow",
}
export enum EasingType {
   InBack = "InBack",
   InBounce = "InBounce",
   InCirc = "InCirc",
   InCubic = "InCubic",
   InElastic = "InElastic",
   InExpo = "InExpo",
   InOutBack = "InOutBack",
   InOutBounce = "InOutBounce",
   InOutCirc = "InOutCirc",
   InOutCubic = "InOutCubic",
   InOutElastic = "InOutElastic",
   InOutExpo = "InOutExpo",
   InOutQuad = "InOutQuad",
   InOutQuart = "InOutQuart",
   InOutQuint = "InOutQuint",
   InOutSine = "InOutSine",
   InQuad = "InQuad",
   InQuart = "InQuart",
   InQuint = "InQuint",
   InSine = "InSine",
   Linear = "Linear",
   OutBack = "OutBack",
   OutBounce = "OutBounce",
   OutCirc = "OutCirc",
   OutCubic = "OutCubic",
   OutElastic = "OutElastic",
   OutExpo = "OutExpo",
   OutQuad = "OutQuad",
   OutQuart = "OutQuart",
   OutQuint = "OutQuint",
   OutSine = "OutSine",
   Spring = "Spring",
}
export enum EnchantmentSlot {
   ArmorFeet = "ArmorFeet",
   ArmorHead = "ArmorHead",
   ArmorLegs = "ArmorLegs",
   ArmorTorso = "ArmorTorso",
   Axe = "Axe",
   Bow = "Bow",
   CarrotStick = "CarrotStick",
   CosmeticHead = "CosmeticHead",
   Crossbow = "Crossbow",
   Elytra = "Elytra",
   FishingRod = "FishingRod",
   Flintsteel = "Flintsteel",
   Hoe = "Hoe",
   MeleeSpear = "MeleeSpear",
   Pickaxe = "Pickaxe",
   Shears = "Shears",
   Shield = "Shield",
   Shovel = "Shovel",
   Spear = "Spear",
   Sword = "Sword",
}
export enum EntityAttachPoint {
   Body = "Body",
   BreathingPoint = "BreathingPoint",
   DropAttachPoint = "DropAttachPoint",
   ExplosionPoint = "ExplosionPoint",
   Eyes = "Eyes",
   Feet = "Feet",
   Head = "Head",
   Mouth = "Mouth",
   WeaponAttachPoint = "WeaponAttachPoint",
}
export enum EntityComponentTypes {
   AddRider = "minecraft:addrider",
   Ageable = "minecraft:ageable",
   Breathable = "minecraft:breathable",
   CanClimb = "minecraft:can_climb",
   CanFly = "minecraft:can_fly",
   CanPowerJump = "minecraft:can_power_jump",
   Color = "minecraft:color",
   Color2 = "minecraft:color2",
   CursorInventory = "minecraft:cursor_inventory",
   EnderInventory = "minecraft:ender_inventory",
   Equippable = "minecraft:equippable",
   Exhaustion = "minecraft:player.exhaustion",
   FireImmune = "minecraft:fire_immune",
   FloatsInLiquid = "minecraft:floats_in_liquid",
   FlyingSpeed = "minecraft:flying_speed",
   FrictionModifier = "minecraft:friction_modifier",
   Healable = "minecraft:healable",
   Health = "minecraft:health",
   Hunger = "minecraft:player.hunger",
   Inventory = "minecraft:inventory",
   IsBaby = "minecraft:is_baby",
   IsCharged = "minecraft:is_charged",
   IsChested = "minecraft:is_chested",
   IsDyeable = "minecraft:is_dyeable",
   IsHiddenWhenInvisible = "minecraft:is_hidden_when_invisible",
   IsIgnited = "minecraft:is_ignited",
   IsIllagerCaptain = "minecraft:is_illager_captain",
   IsSaddled = "minecraft:is_saddled",
   IsShaking = "minecraft:is_shaking",
   IsSheared = "minecraft:is_sheared",
   IsStackable = "minecraft:is_stackable",
   IsStunned = "minecraft:is_stunned",
   IsTamed = "minecraft:is_tamed",
   Item = "minecraft:item",
   LavaMovement = "minecraft:lava_movement",
   Leashable = "minecraft:leashable",
   MarkVariant = "minecraft:mark_variant",
   Movement = "minecraft:movement",
   MovementAmphibious = "minecraft:movement.amphibious",
   MovementBasic = "minecraft:movement.basic",
   MovementFly = "minecraft:movement.fly",
   MovementGeneric = "minecraft:movement.generic",
   MovementGlide = "minecraft:movement.glide",
   MovementHover = "minecraft:movement.hover",
   MovementJump = "minecraft:movement.jump",
   MovementSkip = "minecraft:movement.skip",
   MovementSway = "minecraft:movement.sway",
   NavigationClimb = "minecraft:navigation.climb",
   NavigationFloat = "minecraft:navigation.float",
   NavigationFly = "minecraft:navigation.fly",
   NavigationGeneric = "minecraft:navigation.generic",
   NavigationHover = "minecraft:navigation.hover",
   NavigationWalk = "minecraft:navigation.walk",
   Npc = "minecraft:npc",
   OnFire = "minecraft:onfire",
   Projectile = "minecraft:projectile",
   PushThrough = "minecraft:push_through",
   Rideable = "minecraft:rideable",
   Riding = "minecraft:riding",
   Saturation = "minecraft:player.saturation",
   Scale = "minecraft:scale",
   SkinId = "minecraft:skin_id",
   Strength = "minecraft:strength",
   Tameable = "minecraft:tameable",
   TameMount = "minecraft:tamemount",
   TypeFamily = "minecraft:type_family",
   UnderwaterMovement = "minecraft:underwater_movement",
   Variant = "minecraft:variant",
   WantsJockey = "minecraft:wants_jockey",
}
export enum EntityDamageCause {
   anvil = "anvil",
   blockExplosion = "blockExplosion",
   campfire = "campfire",
   charging = "charging",
   contact = "contact",
   drowning = "drowning",
   entityAttack = "entityAttack",
   entityExplosion = "entityExplosion",
   fall = "fall",
   fallingBlock = "fallingBlock",
   fire = "fire",
   fireTick = "fireTick",
   fireworks = "fireworks",
   flyIntoWall = "flyIntoWall",
   freezing = "freezing",
   lava = "lava",
   lightning = "lightning",
   maceSmash = "maceSmash",
   magic = "magic",
   magma = "magma",
   none = "none",
   override = "override",
   piston = "piston",
   projectile = "projectile",
   ramAttack = "ramAttack",
   selfDestruct = "selfDestruct",
   sonicBoom = "sonicBoom",
   soulCampfire = "soulCampfire",
   stalactite = "stalactite",
   stalagmite = "stalagmite",
   starve = "starve",
   suffocation = "suffocation",
   temperature = "temperature",
   thorns = "thorns",
   void = "void",
   wither = "wither",
}
export enum EntityHealCause {
   Heal = "Heal",
   Regeneration = "Regeneration",
   SelfHeal = "SelfHeal",
   TotemOfUndying = "TotemOfUndying",
}
export enum EntityInitializationCause {
   Born = "Born",
   Event = "Event",
   Loaded = "Loaded",
   Spawned = "Spawned",
   Transformed = "Transformed",
}
export enum EntitySpawnCategory {
   Ambient = "Ambient",
   Axolotls = "Axolotls",
   Creature = "Creature",
   Misc = "Misc",
   Monster = "Monster",
   UndergroundWaterCreature = "UndergroundWaterCreature",
   WaterAmbient = "WaterAmbient",
   WaterCreature = "WaterCreature",
}
export enum EntitySpawnReason {
   Breeding = "Breeding",
   Bucket = "Bucket",
   ChunkGeneration = "ChunkGeneration",
   Command = "Command",
   Conversion = "Conversion",
   DimensionTravel = "DimensionTravel",
   Dispenser = "Dispenser",
   Event = "Event",
   Jockey = "Jockey",
   Load = "Load",
   MobSummoned = "MobSummoned",
   Natural = "Natural",
   Patrol = "Patrol",
   Reinforcement = "Reinforcement",
   SpawnEgg = "SpawnEgg",
   Spawner = "Spawner",
   Structure = "Structure",
   TrialSpawner = "TrialSpawner",
   Triggered = "Triggered",
}
export enum EntitySwingSource {
   Attack = "Attack",
   Build = "Build",
   DropItem = "DropItem",
   Event = "Event",
   Interact = "Interact",
   Mine = "Mine",
   None = "None",
   ThrowItem = "ThrowItem",
   UseItem = "UseItem",
}
export enum EquipmentSlot {
   Body = "Body",
   Chest = "Chest",
   Feet = "Feet",
   Head = "Head",
   Legs = "Legs",
   Mainhand = "Mainhand",
   Offhand = "Offhand",
}
export enum FluidType {
   Lava = "Lava",
   Potion = "Potion",
   PowderSnow = "PowderSnow",
   Water = "Water",
}
export enum GameMode {
   Adventure = "Adventure",
   Creative = "Creative",
   Spectator = "Spectator",
   Survival = "Survival",
}
export enum GameRule {
   CommandBlockOutput = "commandBlockOutput",
   CommandBlocksEnabled = "commandBlocksEnabled",
   DoDayLightCycle = "doDayLightCycle",
   DoEntityDrops = "doEntityDrops",
   DoFireTick = "doFireTick",
   DoImmediateRespawn = "doImmediateRespawn",
   DoInsomnia = "doInsomnia",
   DoLimitedCrafting = "doLimitedCrafting",
   DoMobLoot = "doMobLoot",
   DoMobSpawning = "doMobSpawning",
   DoTileDrops = "doTileDrops",
   DoWeatherCycle = "doWeatherCycle",
   DrowningDamage = "drowningDamage",
   FallDamage = "fallDamage",
   FireDamage = "fireDamage",
   FreezeDamage = "freezeDamage",
   FunctionCommandLimit = "functionCommandLimit",
   KeepInventory = "keepInventory",
   MaxCommandChainLength = "maxCommandChainLength",
   MobGriefing = "mobGriefing",
   NaturalRegeneration = "naturalRegeneration",
   PlayersSleepingPercentage = "playersSleepingPercentage",
   PlayerWaypoints = "playerWaypoints",
   ProjectilesCanBreakBlocks = "projectilesCanBreakBlocks",
   Pvp = "pvp",
   RandomTickSpeed = "randomTickSpeed",
   RecipesUnlock = "recipesUnlock",
   RespawnBlocksExplode = "respawnBlocksExplode",
   SendCommandFeedback = "sendCommandFeedback",
   ShowBorderEffect = "showBorderEffect",
   ShowCoordinates = "showCoordinates",
   ShowDaysPlayed = "showDaysPlayed",
   ShowDeathMessages = "showDeathMessages",
   ShowRecipeMessages = "showRecipeMessages",
   ShowTags = "showTags",
   SpawnRadius = "spawnRadius",
   TntExplodes = "tntExplodes",
   TntExplosionDropDecay = "tntExplosionDropDecay",
}
export enum GraphicsMode {
   Deferred = "Deferred",
   Fancy = "Fancy",
   RayTraced = "RayTraced",
   Simple = "Simple",
}
export enum HandSlot {
   Mainhand = "Mainhand",
   Offhand = "Offhand",
}
export enum HeldItemOption {
   AnyItem = "AnyItem",
   NoItem = "NoItem",
}
export enum HudElement {
   AirBubbles = 9,
   Armor = 1,
   Crosshair = 4,
   Health = 6,
   HorseHealth = 10,
   Hotbar = 5,
   Hunger = 8,
   ItemText = 12,
   PaperDoll = 0,
   ProgressBar = 7,
   StatusEffects = 11,
   ToolTips = 2,
   TouchControls = 3,
}
export enum HudVisibility {
   Hide = 0,
   Reset = 1,
}
export enum InputButton {
   Jump = "Jump",
   Sneak = "Sneak",
}
export enum InputMode {
   Gamepad = "Gamepad",
   GamepadAndMouse = "GamepadAndMouse",
   KeyboardAndMouse = "KeyboardAndMouse",
   MotionController = "MotionController",
   Touch = "Touch",
}
export enum InputPermissionCategory {
   Camera = 1,
   Dismount = 8,
   Jump = 6,
   LateralMovement = 4,
   Mount = 7,
   MoveBackward = 10,
   MoveForward = 9,
   MoveLeft = 11,
   Movement = 2,
   MoveRight = 12,
   Sneak = 5,
}
export enum ItemComponentTypes {
   BlockDynamicProperties = "minecraft:block_dynamic_properties",
   BlockEntityStorage = "minecraft:block_entity_storage",
   Book = "minecraft:book",
   Compostable = "minecraft:compostable",
   Cooldown = "minecraft:cooldown",
   Durability = "minecraft:durability",
   Dyeable = "minecraft:dyeable",
   Enchantable = "minecraft:enchantable",
   Food = "minecraft:food",
   Inventory = "minecraft:inventory",
   Potion = "minecraft:potion",
}
export enum ItemFrameRotation {
   Clockwise135 = "Clockwise135",
   Clockwise180 = "Clockwise180",
   Clockwise225 = "Clockwise225",
   Clockwise270 = "Clockwise270",
   Clockwise315 = "Clockwise315",
   Clockwise45 = "Clockwise45",
   Clockwise90 = "Clockwise90",
   None = "None",
}
export enum ItemLockMode {
   inventory = "inventory",
   none = "none",
   slot = "slot",
}
export enum LavaFlammable {
   Always = "Always",
   Never = "Never",
}
export enum LiquidSettings {
   ApplyWaterlogging = "ApplyWaterlogging",
   IgnoreWaterlogging = "IgnoreWaterlogging",
}
export enum LiquidType {
   Water = "Water",
}
export enum LocatorBarErrorReason {
   WaypointAlreadyExists = "WaypointAlreadyExists",
   WaypointLimitExceeded = "WaypointLimitExceeded",
   WaypointNotFound = "WaypointNotFound",
}
export enum MemoryTier {
   High = 3,
   Low = 1,
   Mid = 2,
   SuperHigh = 4,
   SuperLow = 0,
}
export enum MoonPhase {
   FirstQuarter = 2,
   FullMoon = 0,
   LastQuarter = 6,
   NewMoon = 4,
   WaningCrescent = 3,
   WaningGibbous = 1,
   WaxingCrescent = 5,
   WaxingGibbous = 7,
}
export enum MovementType {
   Immovable = "Immovable",
   Popped = "Popped",
   Push = "Push",
   PushPull = "PushPull",
}
export enum NamespaceNameErrorReason {
   DisallowedNamespace = "DisallowedNamespace",
   NoNamespace = "NoNamespace",
}
export enum ObjectiveSortOrder {
   Ascending = 0,
   Descending = 1,
}
export enum PaletteColor {
   Black = 15,
   Blue = 11,
   Brown = 12,
   Cyan = 9,
   Gray = 7,
   Green = 13,
   LightBlue = 3,
   Lime = 5,
   Magenta = 2,
   Orange = 1,
   Pink = 6,
   Purple = 10,
   Red = 14,
   Silver = 8,
   White = 0,
   Yellow = 4,
}
export enum PassengerOfBlockEmoteType {
   Laying = "Laying",
   Riding = "Riding",
   Standing = "Standing",
}
export enum PlatformType {
   Console = "Console",
   Desktop = "Desktop",
   Mobile = "Mobile",
}
export enum PlayerDimensionChangeSource {
   PlayerRespawn = "PlayerRespawn",
   Portal = "Portal",
   TeleportCommand = "TeleportCommand",
   Unknown = "Unknown",
}
export enum PlayerInventoryType {
   Hotbar = "Hotbar",
   Inventory = "Inventory",
}
export enum PlayerPermissionLevel {
   Custom = 3,
   Member = 1,
   Operator = 2,
   Visitor = 0,
}
export enum PlayerSplitScreenSlot {
   First = "First",
   Fourth = "Fourth",
   Second = "Second",
   Third = "Third",
}
export enum PlayerWaypointsMode {
   Everyone = "Everyone",
   Off = "Off",
}
export enum PoiBlockOccupancyFilter {
   Any = "Any",
   Full = "Full",
   HasVacancy = "HasVacancy",
}
export enum PortalType {
   EndPortal = "EndPortal",
   NetherPortal = "NetherPortal",
}
export enum ScoreboardIdentityType {
   Entity = "Entity",
   FakePlayer = "FakePlayer",
   Player = "Player",
}
export enum ScriptEventSource {
   App = "App",
   Block = "Block",
   Entity = "Entity",
   NPCDialogue = "NPCDialogue",
   Server = "Server",
}
export enum SignSide {
   Back = "Back",
   Front = "Front",
}
export enum StickyType {
   None = "None",
   Same = "Same",
}
export enum StructureAnimationMode {
   Blocks = "Blocks",
   Layers = "Layers",
   None = "None",
}
export enum StructureMirrorAxis {
   None = "None",
   X = "X",
   XZ = "XZ",
   Z = "Z",
}
export enum StructureRotation {
   None = "None",
   Rotate180 = "Rotate180",
   Rotate270 = "Rotate270",
   Rotate90 = "Rotate90",
}
export enum StructureSaveMode {
   Memory = "Memory",
   World = "World",
}
export enum TickingAreaErrorReason {
   IdentifierAlreadyExists = "IdentifierAlreadyExists",
   OverChunkLimit = "OverChunkLimit",
   SideLengthExceeded = "SideLengthExceeded",
   UnknownIdentifier = "UnknownIdentifier",
}
export enum TimeOfDay {
   Day = 1000,
   Midnight = 18000,
   Night = 13000,
   Noon = 6000,
   Sunrise = 23000,
   Sunset = 12000,
}
export enum TintMethod {
   BirchFoliage = "BirchFoliage",
   DefaultFoliage = "DefaultFoliage",
   DryFoliage = "DryFoliage",
   EvergreenFoliage = "EvergreenFoliage",
   Grass = "Grass",
   None = "None",
   Water = "Water",
}
export enum VirtualContainerCloseReason {
   PlayerClosed = "PlayerClosed",
   PlayerDied = "PlayerDied",
   PlayerLeft = "PlayerLeft",
   PlayerSpectating = "PlayerSpectating",
   ServerClosed = "ServerClosed",
   UserBusy = "UserBusy",
}
export enum VirtualContainerOpenErrorReason {
   ContainerScreenOpen = "ContainerScreenOpen",
   PlayerDead = "PlayerDead",
   PlayerNotReady = "PlayerNotReady",
   PlayerSleeping = "PlayerSleeping",
   PlayerSpectating = "PlayerSpectating",
   PreviousScreenClosing = "PreviousScreenClosing",
}
export enum WatchdogTerminateReason {
   Hang = "Hang",
   StackOverflow = "StackOverflow",
}
export enum WaypointTexture {
   Circle = "minecraft:circle",
   SmallSquare = "minecraft:small_square",
   SmallStar = "minecraft:small_star",
   Square = "minecraft:square",
}
export enum WeatherType {
   Clear = "Clear",
   Rain = "Rain",
   Thunder = "Thunder",
}

export interface AABB {
   center: Vector3;
   extent: Vector3;
}
export interface AnimationOptions {
   animation: SplineAnimation;
   totalTimeSeconds: number;
}
export interface BiomeFilter {
   excludeBiomes?: Array<string>;
   excludeNamespaces?: Array<string>;
   excludeTags?: Array<string>;
   includeBiomes?: Array<string>;
   includeNamespaces?: Array<string>;
   includeTags?: Array<string>;
}
export interface BiomeSearchOptions {
   boundingSize?: Vector3;
}
export interface BlockBoundingBox {
   max: Vector3;
   min: Vector3;
}
export interface BlockContainerAccessEventOptions {
   accessSourceFilter?: ContainerAccessSourceFilter;
   blockFilter?: BlockFilter;
}
export interface BlockCustomComponent {
   beforeOnPlayerPlace?: (arg0: BlockComponentPlayerPlaceBeforeEvent, arg1: CustomComponentParameters)=>void;
   onBlockStateChange?: (arg0: BlockComponentBlockStateChangeEvent, arg1: CustomComponentParameters)=>void;
   onBreak?: (arg0: BlockComponentBlockBreakEvent, arg1: CustomComponentParameters)=>void;
   onEntity?: (arg0: BlockComponentEntityEvent, arg1: CustomComponentParameters)=>void;
   onEntityFallOn?: (arg0: BlockComponentEntityFallOnEvent, arg1: CustomComponentParameters)=>void;
   onNamedTick?: (arg0: BlockComponentNamedTickEvent, arg1: CustomComponentParameters)=>void;
   onNeighborChanged?: (arg0: BlockComponentNeighborChangedAfterEvent, arg1: CustomComponentParameters)=>void;
   onPlace?: (arg0: BlockComponentOnPlaceEvent, arg1: CustomComponentParameters)=>void;
   onPlayerBreak?: (arg0: BlockComponentPlayerBreakEvent, arg1: CustomComponentParameters)=>void;
   onPlayerInteract?: (arg0: BlockComponentPlayerInteractEvent, arg1: CustomComponentParameters)=>void;
   onRandomTick?: (arg0: BlockComponentRandomTickEvent, arg1: CustomComponentParameters)=>void;
   onRedstoneUpdate?: (arg0: BlockComponentRedstoneUpdateEvent, arg1: CustomComponentParameters)=>void;
   onStepOff?: (arg0: BlockComponentStepOffEvent, arg1: CustomComponentParameters)=>void;
   onStepOn?: (arg0: BlockComponentStepOnEvent, arg1: CustomComponentParameters)=>void;
   onTick?: (arg0: BlockComponentTickEvent, arg1: CustomComponentParameters)=>void;
}
export interface BlockEventOptions {
   blockTypes?: Array<string>;
   excludeNamespaces?: Array<string>;
   includeNamespaces?: Array<string>;
   permutations?: Array<BlockPermutation>;
}
export interface BlockFillOptions {
   blockFilter?: BlockFilter;
   ignoreChunkBoundErrors?: boolean;
}
export interface BlockFilter {
   excludeNamespaces?: Array<string>;
   excludePermutations?: Array<BlockPermutation>;
   excludeTags?: Array<string>;
   excludeTypes?: Array<string>;
   includeNamespaces?: Array<string>;
   includePermutations?: Array<BlockPermutation>;
   includeTags?: Array<string>;
   includeTypes?: Array<string>;
}
export interface BlockHitInformation {
   block: Block;
   face: Direction;
   faceLocation: Vector3;
}
//@ts-ignore
export interface BlockQueryOptions extends BlockFilter {
   closest?: number;
   farthest?: number;
   location?: Vector3;
}
export interface BlockRaycastHit {
   block: Block;
   face: Direction;
   faceLocation: Vector3;
}
//@ts-ignore
export interface BlockRaycastOptions extends BlockFilter {
   includeLiquidBlocks?: boolean;
   includePassableBlocks?: boolean;
   maxDistance?: number;
   usePreciseRaycast?: boolean;
}
//@ts-ignore
export interface BlockSearchOptions extends BlockFilter {
   includeLiquidBlocks?: boolean;
   includePassableBlocks?: boolean;
   maxDistance?: number;
}
export interface CameraAttachOptions {
   entity: Entity;
   locator: EntityAttachPoint;
}
export interface CameraFadeOptions {
   fadeColor?: RGB;
   fadeTime?: CameraFadeTimeOptions;
}
export interface CameraFadeTimeOptions {
   fadeInTime: number;
   fadeOutTime: number;
   holdTime: number;
}
export interface CameraFixedBoomOptions {
   entityOffset?: Vector3;
   viewOffset?: Vector2;
}
export interface CameraFovOptions {
   easeOptions?: EaseOptions;
   fov?: number;
}
export interface CameraSetFacingOptions {
   easeOptions?: EaseOptions;
   facingEntity: Entity;
   location?: Vector3;
}
export interface CameraSetLocationOptions {
   easeOptions?: EaseOptions;
   location: Vector3;
}
export interface CameraSetPosOptions {
   easeOptions?: EaseOptions;
   facingLocation: Vector3;
   location?: Vector3;
}
export interface CameraSetRotOptions {
   easeOptions?: EaseOptions;
   location?: Vector3;
   rotation: Vector2;
}
export interface CameraShakeOptions {
   duration: number;
   intensity: number;
   type: CameraShakeType;
}
export interface CameraTargetOptions {
   offsetFromTargetCenter?: Vector3;
   targetEntity: Entity;
}
export interface ContainerAccessSource {
   entity?: Entity;
}
export interface ContainerAccessSourceFilter {
   entityFilter?: EntityFilter;
}
export interface ContainerRules {
   allowedItems: Array<string>;
   allowNestedStorageItems: boolean;
   bannedItems: Array<string>;
   weightLimit?: number;
}
export interface CustomCommand {
   cheatsRequired?: boolean;
   description: string;
   mandatoryParameters?: Array<CustomCommandParameter>;
   name: string;
   optionalParameters?: Array<CustomCommandParameter>;
   permissionLevel: CommandPermissionLevel;
}
export interface CustomCommandParameter {
   enumName?: string;
   name: string;
   type: CustomCommandParamType;
}
export interface CustomCommandResult {
   message?: RawMessage | string;
   status: CustomCommandStatus;
}
export interface CustomTexture {
   iconHeight: number;
   iconWidth: number;
   path: string;
}
export interface DefinitionModifier {
   addedComponentGroups: Array<string>;
   removedComponentGroups: Array<string>;
   triggers: Array<Trigger>;
}
export interface DimensionLocation {
   dimension: Dimension;
   x: number;
   y: number;
   z: number;
}
export interface EaseOptions {
   easeTime?: number;
   easeType?: EasingType;
}
export interface Enchantment {
   level: number;
   type: EnchantmentType;
}
export interface EntityApplyDamageByProjectileOptions {
   damagingEntity?: Entity;
   damagingProjectile: Entity;
}
export interface EntityApplyDamageOptions {
   cause: EntityDamageCause;
   damagingEntity?: Entity;
}
export interface EntityContainerAccessEventOptions {
   accessSourceFilter?: ContainerAccessSourceFilter;
   entityFilter?: EntityFilter;
}
export interface EntityDamageSource {
   cause: EntityDamageCause;
   damagingEntity?: Entity;
   damagingProjectile?: Entity;
}
export interface EntityDataDrivenTriggerEventOptions {
   entities?: Array<Entity>;
   entityTypes?: Array<string>;
   eventTypes?: Array<string>;
}
export interface EntityEffectOptions {
   amplifier?: number;
   showParticles?: boolean;
}
export interface EntityEventOptions {
   entities?: Array<Entity>;
   entityTypes?: Array<string>;
   excludeNamespaces?: Array<string>;
   includeNamespaces?: Array<string>;
}
export interface EntityFilter {
   excludeFamilies?: Array<string>;
   excludeGameModes?: Array<GameMode>;
   excludeNames?: Array<string>;
   excludeNamespaces?: Array<string>;
   excludeTags?: Array<string>;
   excludeTypes?: Array<string>;
   families?: Array<string>;
   gameMode?: GameMode;
   maxHorizontalRotation?: number;
   maxLevel?: number;
   maxVerticalRotation?: number;
   minHorizontalRotation?: number;
   minLevel?: number;
   minVerticalRotation?: number;
   name?: string;
   namespaces?: Array<string>;
   propertyOptions?: Array<EntityQueryPropertyOptions>;
   scoreOptions?: Array<EntityQueryScoreOptions>;
   tags?: Array<string>;
   type?: string;
}
export interface EntityHealEventOptions {
   allowedHealCauses?: Array<EntityHealCause>;
   entityFilter?: EntityFilter;
}
export interface EntityHitInformation {
   entity?: Entity;
}
export interface EntityHurtAfterEventOptions {
   allowedDamageCauses?: Array<EntityDamageCause>;
   entities?: Array<Entity>;
   entityFilter?: EntityFilter;
   entityTypes?: Array<string>;
}
export interface EntityHurtBeforeEventOptions {
   allowedDamageCauses?: Array<EntityDamageCause>;
   entityFilter?: EntityFilter;
}
export interface EntityItemDropEventOptions {
   entityFilter?: EntityFilter;
   itemFilter?: ItemFilter;
}
export interface EntityItemPickupEventOptions {
   entityFilter?: EntityFilter;
   itemFilter?: ItemFilter;
}
//@ts-ignore
export interface EntityQueryOptions extends EntityFilter {
   closest?: number;
   farthest?: number;
   location?: Vector3;
   maxDistance?: number;
   minDistance?: number;
   volume?: Vector3;
}
export interface EntityQueryPropertyOptions {
   exclude?: boolean;
   propertyId: string;
   value?: boolean | string | EqualsComparison | GreaterThanComparison | GreaterThanOrEqualsComparison | LessThanComparison | LessThanOrEqualsComparison | NotEqualsComparison | RangeComparison;
}
export interface EntityQueryScoreOptions {
   exclude?: boolean;
   maxScore?: number;
   minScore?: number;
   objective?: string;
}
export interface EntityRaycastHit {
   distance: number;
   entity: Entity;
}
//@ts-ignore
export interface EntityRaycastOptions extends EntityFilter {
   ignoreBlockCollision?: boolean;
   includeLiquidBlocks?: boolean;
   includePassableBlocks?: boolean;
   maxDistance?: number;
   usePreciseRaycast?: boolean;
}
export interface EntitySneakingChangedEventOptions {
   entityFilter?: EntityFilter;
}
export interface EntityTamedEventOptions {
   entityFilter?: EntityFilter;
   tamingEntityFilter?: EntityFilter;
}
export interface EntityVisibilityRules {
   showDead?: boolean;
   showInvisible?: boolean;
   showSneaking?: boolean;
}
export interface EqualsComparison {
   equals: boolean | number | string;
}
export interface ExplosionOptions {
   allowUnderwater?: boolean;
   breaksBlocks?: boolean;
   causesFire?: boolean;
   source?: Entity;
}
export interface GetBlocksStandingOnOptions {
   blockFilter?: BlockFilter;
   ignoreThinBlocks?: boolean;
}
export interface GreaterThanComparison {
   greaterThan: number;
}
export interface GreaterThanOrEqualsComparison {
   greaterThanOrEquals: number;
}
export interface HotbarEventOptions {
   allowedSlots?: Array<number>;
}
export interface InputEventOptions {
   buttons?: Array<InputButton>;
   state?: ButtonState;
}
export interface InventoryItemEventOptions {
   allowedSlots?: Array<number>;
   excludeItems?: Array<string>;
   excludeNamespaces?: Array<string>;
   excludeTags?: Array<string>;
   ignoreQuantityChange?: boolean;
   includeItems?: Array<string>;
   includeNamespaces?: Array<string>;
   includeTags?: Array<string>;
   inventoryType?: PlayerInventoryType;
}
export interface ItemCustomComponent {
   onBeforeDurabilityDamage?: (arg0: ItemComponentBeforeDurabilityDamageEvent, arg1: CustomComponentParameters)=>void;
   onCompleteUse?: (arg0: ItemComponentCompleteUseEvent, arg1: CustomComponentParameters)=>void;
   onConsume?: (arg0: ItemComponentConsumeEvent, arg1: CustomComponentParameters)=>void;
   onHitEntity?: (arg0: ItemComponentHitEntityEvent, arg1: CustomComponentParameters)=>void;
   onMineBlock?: (arg0: ItemComponentMineBlockEvent, arg1: CustomComponentParameters)=>void;
   onReleaseUse?: (arg0: ItemComponentReleaseUseEvent, arg1: CustomComponentParameters)=>void;
   onUse?: (arg0: ItemComponentUseEvent, arg1: CustomComponentParameters)=>void;
   onUseOn?: (arg0: ItemComponentUseOnEvent, arg1: CustomComponentParameters)=>void;
}
export interface ItemFilter {
   excludeNamespaces?: Array<string>;
   includeNamespaces?: Array<string>;
   includeTypes?: Array<ItemType | string>;
}
export interface JigsawPlaceOptions {
   includeEntities?: boolean;
   keepJigsaws?: boolean;
   liquidSettings?: LiquidSettings;
}
export interface JigsawStructurePlaceOptions {
   ignoreStartHeight?: boolean;
   includeEntities?: boolean;
   keepJigsaws?: boolean;
   liquidSettings?: LiquidSettings;
}
export interface LessThanComparison {
   lessThan: number;
}
export interface LessThanOrEqualsComparison {
   lessThanOrEquals: number;
}
export interface MusicOptions {
   fade?: number;
   loop?: boolean;
   volume?: number;
}
export interface NeighborChange {
   blockPermutation: BlockPermutation;
   direction: Direction;
   previousPermutation: BlockPermutation;
}
export interface NotEqualsComparison {
   notEquals: boolean | number | string;
}
export interface PlayAnimationOptions {
   blendOutTime?: number;
   controller?: string;
   nextState?: string;
   players?: Array<Player>;
   stopExpression?: string;
}
export interface PlayerAimAssistSettings {
   distance?: number;
   presetId: string;
   targetMode?: AimAssistTargetMode;
   viewAngle?: Vector2;
}
export interface PlayerBreakingBlockEventOptions {
   blockFilter?: BlockFilter;
   playerFilter?: EntityFilter;
}
export interface PlayerCraftRecipeEventOptions {
   blockFilter?: BlockFilter;
   itemFilter?: ItemFilter;
   playerFilter?: EntityFilter;
}
export interface PlayerSoundOptions {
   location?: Vector3;
   loopCount?: number;
   pitch?: number;
   volume?: number;
}
export interface PlayerSwingEventOptions {
   heldItemOption?: HeldItemOption;
   swingSource?: EntitySwingSource;
}
//@ts-ignore
export interface PlayerVisibilityRules extends EntityVisibilityRules {
   showHidden?: boolean;
   showSpectator?: boolean;
   showSpectatorToSpectator?: boolean;
}
export interface PoiDistancePair {
   distance: number;
   poi: PoiBlockInstance;
}
export interface PoiNameFilter {
   name: string;
}
export interface PoiTagFilter {
   tags: Array<string>;
}
export interface PrimitiveShapeQueryOptions {
   attachedTo?: Entity;
   location?: Vector3;
   maxDistance?: number;
   minDistance?: number;
}
export interface ProgressKeyFrame {
   alpha: number;
   easingFunc?: EasingType;
   timeSeconds: number;
}
export interface ProjectileShootOptions {
   uncertainty?: number;
}
export interface RangeComparison {
   lowerBound: number;
   upperBound: number;
}
export interface RawMessage {
   rawtext?: Array<RawMessage>;
   score?: RawMessageScore;
   text?: string;
   translate?: string;
   with?: Array<string> | RawMessage;
}
export interface RawMessageScore {
   name?: string;
   objective?: string;
}
export interface RawText {
   rawtext?: Array<RawMessage>;
}
export interface RGB {
   blue: number;
   green: number;
   red: number;
}
//@ts-ignore
export interface RGBA extends RGB {
   alpha: number;
}
export interface RotationKeyFrame {
   easingFunc?: EasingType;
   rotation: Vector3;
   timeSeconds: number;
}
export interface ScheduledNamedTick {
   eventName: string;
   tickDelay: number;
}
export interface ScoreboardObjectiveDisplayOptions {
   objective: ScoreboardObjective;
   sortOrder?: ObjectiveSortOrder;
}
export interface ScriptEventMessageFilterOptions {
   namespaces: Array<string>;
}
export interface SoundDefinitionDurationInfo {
   duration: number;
}
export interface SoundDefinitionFilter {
   artists?: Array<string>;
   excludeNamespaces?: Array<string>;
   genres?: Array<string>;
   includeNamespaces?: Array<string>;
   maxDuration?: number;
   minDuration?: number;
   moods?: Array<string>;
   tags?: Record<string,Array<string>>;
   titles?: Array<string>;
}
export interface SoundDefinitionMusicInfo {
   artist?: string;
   genres?: Array<string>;
   moods?: Array<string>;
   title?: string;
}
export interface SpawnEntityOptions {
   initialPersistence?: boolean;
   initialRotation?: number;
   spawnEvent?: string;
}
export interface SplineAnimation {
   progressKeyFrames: Array<ProgressKeyFrame>;
   rotationKeyFrames: Array<RotationKeyFrame>;
}
export interface StructureCreateOptions {
   includeBlocks?: boolean;
   includeEntities?: boolean;
   saveMode?: StructureSaveMode;
}
export interface StructurePlaceOptions {
   animationMode?: StructureAnimationMode;
   animationSeconds?: number;
   includeBlocks?: boolean;
   includeEntities?: boolean;
   integrity?: number;
   integritySeed?: string;
   mirror?: StructureMirrorAxis;
   rotation?: StructureRotation;
   waterlogged?: boolean;
}
export interface TeleportOptions {
   checkForBlocks?: boolean;
   dimension?: Dimension;
   facingLocation?: Vector3;
   forceProvidedPositionOnDimensionChange?: boolean;
   keepVelocity?: boolean;
   rotation?: Vector2;
}
export interface TickingArea {
   boundingBox: BlockBoundingBox;
   chunkCount: number;
   dimension: Dimension;
   identifier: string;
   isFullyLoaded: boolean;
}
export interface TickingAreaOptions {
   dimension: Dimension;
   from: Vector3;
   to: Vector3;
}
export interface TimeMarkerOptions {
   name: string;
   period?: number;
   time: number;
}
export interface TitleDisplayOptions {
   fadeInDuration: number;
   fadeOutDuration: number;
   stayDuration: number;
   subtitle?: Array<RawMessage | string> | RawMessage | string;
}
export interface Vector2 {
   x: number;
   y: number;
}
export interface Vector3 {
   x: number;
   y: number;
   z: number;
}
export interface VectorXZ {
   x: number;
   z: number;
}
export interface VirtualContainerEventOptions {
   containers?: Array<VirtualContainer>;
}
export interface VirtualContainerOptions {
   size: number;
   title?: string;
}
export interface WaypointTextureBounds {
   lowerBound: number;
   texture: CustomTexture | WaypointTexture;
   upperBound?: number;
}
export interface WaypointTextureSelector {
   textureBoundsList: Array<WaypointTextureBounds>;
}
export interface WorldClockEventOptions {
   clock: string;
}
export interface WorldClockRegistrationOptions {
   timeMarkers?: Array<TimeMarkerOptions>;
}
export interface WorldClockTimeMarkerEventOptions {
   clock: string;
   timeMarker?: string;
}
export interface WorldSoundOptions {
   isBroadcast?: boolean;
   loopCount?: number;
   pitch?: number;
   volume?: number;
}

export class AimAssistCategory {
   public readonly defaultBlockPriority: number;
   public readonly defaultEntityPriority: number;
   public readonly identifier: string;
   public getBlockPriorities(): Record<string,number>;
   public getBlockTagPriorities(): Record<string,number>;
   public getEntityPriorities(): Record<string,number>;
   public getEntityTypeFamilyPriorities(): Record<string,number>;
   private constructor();
}
export class AimAssistCategorySettings {
   public defaultBlockPriority: number;
   public defaultEntityPriority: number;
   public readonly identifier: string;
   public constructor(identifier: string);
   public getBlockPriorities(): Record<string,number>;
   public getBlockTagPriorities(): Record<string,number>;
   public getEntityPriorities(): Record<string,number>;
   public getEntityTypeFamilyPriorities(): Record<string,number>;
   public setBlockPriorities(blockPriorities: Record<string,number>): void;
   public setBlockTagPriorities(blockTagPriorities: Record<string,number>): void;
   public setEntityPriorities(entityPriorities: Record<string,number>): void;
   public setEntityTypeFamilyPriorities(entityTypeFamilyPriorities: Record<string,number>): void;
}
export class AimAssistPreset {
   public readonly defaultItemSettings?: string;
   public readonly handSettings?: string;
   public readonly identifier: string;
   public getExcludedBlockTagTargets(): Array<string>;
   public getExcludedBlockTargets(): Array<string>;
   public getExcludedEntityTargets(): Array<string>;
   public getExcludedEntityTypeFamilyTargets(): Array<string>;
   public getItemSettings(): Record<string,string>;
   public getLiquidTargetingItems(): Array<string>;
   private constructor();
}
export class AimAssistPresetSettings {
   public defaultItemSettings?: string;
   public handSettings?: string;
   public readonly identifier: string;
   public constructor(identifier: string);
   public getExcludedBlockTagTargets(): (Array<string> | undefined);
   public getExcludedBlockTargets(): (Array<string> | undefined);
   public getExcludedEntityTargets(): (Array<string> | undefined);
   public getExcludedEntityTypeFamilyTargets(): (Array<string> | undefined);
   public getItemSettings(): Record<string,string>;
   public getLiquidTargetingItems(): (Array<string> | undefined);
   public setExcludedBlockTagTargets(blockTagTargets?: Array<string>): void;
   public setExcludedBlockTargets(blockTargets?: Array<string>): void;
   public setExcludedEntityTargets(entityTargets?: Array<string>): void;
   public setExcludedEntityTypeFamilyTargets(entityTypeFamilyTargets?: Array<string>): void;
   public setItemSettings(itemSettings: Record<string,string>): void;
   public setLiquidTargetingItems(items?: Array<string>): void;
}
export class AimAssistRegistry {
   public static readonly DefaultCategoryId = "minecraft:default";
   public static readonly DefaultPresetId = "minecraft:aim_assist_default";
   public addCategory(category: AimAssistCategorySettings): AimAssistCategory;
   public addPreset(preset: AimAssistPresetSettings): AimAssistPreset;
   public getCategories(): Array<AimAssistCategory>;
   public getCategory(categoryId: string): (AimAssistCategory | undefined);
   public getPreset(presetId: string): (AimAssistPreset | undefined);
   public getPresets(): Array<AimAssistPreset>;
   private constructor();
}
export class BannerPattern {
   public readonly color: string;
   public readonly pattern: string;
   private constructor();
}
export class BiomeType {
   public readonly id: string;
   public getTags(): Array<string>;
   public hasTags(tags: Array<string>): boolean;
   private constructor();
}
export class BiomeTypes {
   public static get(typeName: string): (BiomeType | undefined);
   public static getAll(): Array<BiomeType>;
   private constructor();
}
export class Block {
   public readonly dimension: Dimension;
   public readonly isAir: boolean;
   public readonly isLiquid: boolean;
   public readonly isSolid: boolean;
   public readonly isValid: boolean;
   public readonly isWaterlogged: boolean;
   public readonly localizationKey: string;
   public readonly location: Vector3;
   public readonly permutation: BlockPermutation;
   public readonly type: BlockType;
   public readonly typeId: string;
   public readonly x: number;
   public readonly y: number;
   public readonly z: number;
   public above(steps?: number): (Block | undefined);
   public below(steps?: number): (Block | undefined);
   public bottomCenter(): Vector3;
   public canBeDestroyedByLiquidSpread(liquidType: LiquidType): boolean;
   public canContainLiquid(liquidType: LiquidType): boolean;
   public canPlace(blockToPlace: BlockPermutation | BlockType | string, faceToPlaceOn?: Direction): boolean;
   public center(): Vector3;
   public east(steps?: number): (Block | undefined);
   public getAllScheduledNamedTicks(): Array<ScheduledNamedTick>;
   public getComponent(componentId: string): (BlockComponent | undefined);
   public getComponents(): Array<BlockComponent>;
   public getItemStack(amount?: number, withData?: boolean): (ItemStack | undefined);
   public getLightLevel(): number;
   public getMapColor(): RGBA;
   public getParts(): (Array<Block> | undefined);
   public getRedstonePower(): (number | undefined);
   public getScheduledNamedTickCount(): number;
   public getSkyLightLevel(): number;
   public getTags(): Array<string>;
   public hasComponent(componentId: string): boolean;
   public hasScheduledNamedTick(eventName: string): boolean;
   public hasTag(tag: string): boolean;
   public isLiquidBlocking(liquidType: LiquidType): boolean;
   public liquidCanFlowFromDirection(liquidType: LiquidType, flowDirection: Direction): boolean;
   public liquidSpreadCausesSpawn(liquidType: LiquidType): boolean;
   public matches(blockName: string, states?: Record<string,boolean | number | string>): boolean;
   public north(steps?: number): (Block | undefined);
   public offset(offset: Vector3): (Block | undefined);
   public removeScheduledNamedTicks(eventName: string): void;
   public scheduleNamedTick(eventName: string, tickDelay: number): void;
   public setPermutation(permutation: BlockPermutation): void;
   public setType(blockType: BlockType | string): void;
   public setWaterlogged(isWaterlogged: boolean): void;
   public south(steps?: number): (Block | undefined);
   public trySetPermutation(permutation: BlockPermutation): boolean;
   public west(steps?: number): (Block | undefined);
   private constructor();
}
export class BlockBoundingBoxUtils {
   public static createValid(min: Vector3, max: Vector3): BlockBoundingBox;
   public static dilate(box: BlockBoundingBox, size: Vector3): BlockBoundingBox;
   public static equals(box: BlockBoundingBox, other: BlockBoundingBox): boolean;
   public static expand(box: BlockBoundingBox, other: BlockBoundingBox): BlockBoundingBox;
   public static getCenter(box: BlockBoundingBox): Vector3;
   public static getIntersection(box: BlockBoundingBox, other: BlockBoundingBox): (BlockBoundingBox | undefined);
   public static getSpan(box: BlockBoundingBox): Vector3;
   public static intersects(box: BlockBoundingBox, other: BlockBoundingBox): boolean;
   public static isInside(box: BlockBoundingBox, pos: Vector3): boolean;
   public static isValid(box: BlockBoundingBox): boolean;
   public static translate(box: BlockBoundingBox, delta: Vector3): BlockBoundingBox;
   private constructor();
}
//@ts-ignore
export class BlockClimbablePropertiesComponent extends BlockComponent {
   public static readonly componentId = "minecraft:climbable";
   public readonly canClimb: boolean;
   public readonly canHoldPositionWhileSneaking: boolean;
   public readonly speedModifier: number;
   private constructor();
}
//@ts-ignore
export class BlockComponent extends Component {
   public readonly block: Block;
   private constructor();
}
//@ts-ignore
export class BlockComponentBlockBreakEvent extends BlockEvent {
   public readonly blockDestructionSource?: Block;
   public readonly brokenBlockPermutation: BlockPermutation;
   public readonly entitySource?: Entity;
   private constructor();
}
//@ts-ignore
export class BlockComponentBlockStateChangeEvent extends BlockEvent {
   public readonly previousPermutation: BlockPermutation;
   private constructor();
}
//@ts-ignore
export class BlockComponentEntityEvent extends BlockEvent {
   public readonly blockPermutation: BlockPermutation;
   public readonly entitySource: Entity;
   public readonly name: string;
   private constructor();
}
//@ts-ignore
export class BlockComponentEntityFallOnEvent extends BlockEvent {
   public readonly entity?: Entity;
   public readonly fallDistance: number;
   private constructor();
}
//@ts-ignore
export class BlockComponentNamedTickEvent extends BlockEvent {
   public readonly name: string;
   public isMine(): boolean;
   private constructor();
}
//@ts-ignore
export class BlockComponentNeighborChangedAfterEvent extends BlockEvent {
   public getChanges(): Array<NeighborChange>;
   private constructor();
}
//@ts-ignore
export class BlockComponentOnPlaceEvent extends BlockEvent {
   public readonly previousBlock: BlockPermutation;
   private constructor();
}
//@ts-ignore
export class BlockComponentPlayerBreakEvent extends BlockEvent {
   public readonly brokenBlockPermutation: BlockPermutation;
   public readonly player?: Player;
   private constructor();
}
//@ts-ignore
export class BlockComponentPlayerInteractEvent extends BlockEvent {
   public readonly face: Direction;
   public readonly faceLocation?: Vector3;
   public readonly handSlot: HandSlot;
   public readonly player?: Player;
   private constructor();
}
//@ts-ignore
export class BlockComponentPlayerPlaceBeforeEvent extends BlockEvent {
   public cancel: boolean;
   public readonly face: Direction;
   public readonly handSlot: HandSlot;
   public permutationToPlace: BlockPermutation;
   public readonly player?: Player;
   private constructor();
}
//@ts-ignore
export class BlockComponentRandomTickEvent extends BlockEvent {
   private constructor();
}
//@ts-ignore
export class BlockComponentRedstoneUpdateEvent extends BlockEvent {
   public readonly firstUpdate: boolean;
   public readonly powerLevel: number;
   public readonly previousPowerLevel: number;
   private constructor();
}
export class BlockComponentRegistry {
   public registerCustomComponent(name: string, customComponent: BlockCustomComponent): void;
   private constructor();
}
//@ts-ignore
export class BlockComponentStepOffEvent extends BlockEvent {
   public readonly entity?: Entity;
   private constructor();
}
//@ts-ignore
export class BlockComponentStepOnEvent extends BlockEvent {
   public readonly entity?: Entity;
   private constructor();
}
//@ts-ignore
export class BlockComponentTickEvent extends BlockEvent {
   private constructor();
}
//@ts-ignore
export class BlockContainerClosedAfterEvent extends BlockEvent {
   public closeSource: ContainerAccessSource;
   private constructor();
}
export class BlockContainerClosedAfterEventSignal {
   public subscribe(callback: (arg0: BlockContainerClosedAfterEvent)=>void, options?: BlockContainerAccessEventOptions): (arg0: BlockContainerClosedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: BlockContainerClosedAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class BlockContainerOpenedAfterEvent extends BlockEvent {
   public openSource: ContainerAccessSource;
   private constructor();
}
export class BlockContainerOpenedAfterEventSignal {
   public subscribe(callback: (arg0: BlockContainerOpenedAfterEvent)=>void, options?: BlockContainerAccessEventOptions): (arg0: BlockContainerOpenedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: BlockContainerOpenedAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class BlockCustomComponentInstance extends BlockComponent {
   public readonly customComponentParameters: CustomComponentParameters;
   private constructor();
}
//@ts-ignore
export class BlockDynamicPropertiesComponent extends BlockComponent {
   public static readonly componentId = "minecraft:dynamic_properties";
   public get(key: string): (boolean | number | number | string | Vector3 | undefined);
   public set(key: string, value?: boolean | number | number | string | Vector3): void;
   public totalByteCount(): number;
   private constructor();
}
//@ts-ignore
export class BlockEntityStorageComponent extends BlockComponent {
   public static readonly componentId = "minecraft:entity_storage";
   public getEntities(): Array<BlockEntityStorageInfo>;
   public release(entityId: string): Entity;
   public remove(entityId: string): void;
   public size(): number;
   public store(entity: Entity): string;
   public totalSize(): number;
   public transfer(entityId: string, targetBlock: Block): void;
   private constructor();
}
export class BlockEntityStorageInfo {
   public readonly definitionId: string;
   public readonly uniqueId: string;
   private constructor();
}
export class BlockEvent {
   public readonly block: Block;
   public readonly dimension: Dimension;
   private constructor();
}
//@ts-ignore
export class BlockExplodeAfterEvent extends BlockEvent {
   public readonly explodedBlockPermutation: BlockPermutation;
   public readonly source?: Entity;
   private constructor();
}
export class BlockExplodeAfterEventSignal {
   public subscribe(callback: (arg0: BlockExplodeAfterEvent)=>void): (arg0: BlockExplodeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: BlockExplodeAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class BlockFlammableComponent extends BlockComponent {
   public static readonly componentId = "minecraft:flammable";
   public readonly catchChanceModifier: number;
   public readonly destroyChanceModifier: number;
   public readonly infiniteBurning: boolean;
   public readonly lavaFlammable: LavaFlammable;
   private constructor();
}
//@ts-ignore
export class BlockFluidContainerComponent extends BlockComponent {
   public static readonly componentId = "minecraft:fluid_container";
   public fillLevel: number;
   public fluidColor: RGBA;
   public addDye(dye: ItemType): void;
   public getFluidType(): FluidType;
   public setFluidType(fluidType: FluidType): void;
   public setPotion(itemStack: ItemStack): void;
   private constructor();
}
//@ts-ignore
export class BlockInstrumentComponent extends BlockComponent {
   public static readonly componentId = "minecraft:instrument_sound";
   public getInstrumentName(face: Direction): string;
   public playInstrumentSound(face: Direction, soundOptions?: WorldSoundOptions): void;
   private constructor();
}
//@ts-ignore
export class BlockInventoryComponent extends BlockComponent {
   public static readonly componentId = "minecraft:inventory";
   public readonly container?: Container;
   private constructor();
}
//@ts-ignore
export class BlockItemFrameComponent extends BlockComponent {
   public static readonly componentId = "minecraft:item_frame";
   public dropFramedItem(): void;
   public getFramedItem(): (ItemStack | undefined);
   public getRotation(): ItemFrameRotation;
   public setFramedItem(itemStack?: ItemStack): void;
   public setRotation(rotation: ItemFrameRotation): void;
   private constructor();
}
export class BlockLocationIterator {
   public isValid(): boolean;
   private constructor();
   public [Symbol.iterator](): Iterator<Vector3>;
}
//@ts-ignore
export class BlockMapColorComponent extends BlockComponent {
   public static readonly componentId = "minecraft:map_color";
   public readonly color: RGBA;
   public readonly tintedColor: RGBA;
   public readonly tintMethod: TintMethod;
   private constructor();
}
//@ts-ignore
export class BlockMovableComponent extends BlockComponent {
   public static readonly componentId = "minecraft:movable";
   public readonly movementType: MovementType;
   public readonly stickyType: StickyType;
   private constructor();
}
export class BlockPermutation {
   public readonly localizationKey: string;
   public readonly type: BlockType;
   public canBeDestroyedByLiquidSpread(liquidType: LiquidType): boolean;
   public canContainLiquid(liquidType: LiquidType): boolean;
   public getAllStates(): Record<string,boolean | number | string>;
   public getItemStack(amount?: number): (ItemStack | undefined);
   public getState(stateName: string): (boolean | number | string | undefined);
   public getTags(): Array<string>;
   public hasTag(tag: string): boolean;
   public isLiquidBlocking(liquidType: LiquidType): boolean;
   public liquidSpreadCausesSpawn(liquidType: LiquidType): boolean;
   public matches(blockName: string, states?: Record<string,boolean | number | string>): boolean;
   public static resolve(blockName: string, states?: Record<string,boolean | number | string>): BlockPermutation;
   public withState(name: string, value: boolean | number | string): BlockPermutation;
   private constructor();
}
//@ts-ignore
export class BlockPistonComponent extends BlockComponent {
   public static readonly componentId = "minecraft:piston";
   public readonly isMoving: boolean;
   public readonly state: BlockPistonState;
   public getAttachedBlocks(): Array<Block>;
   public getAttachedBlocksLocations(): Array<Vector3>;
   private constructor();
}
//@ts-ignore
export class BlockPrecipitationInteractionsComponent extends BlockComponent {
   public static readonly componentId = "minecraft:precipitation_interactions";
   public accumulatesSnow(): boolean;
   public isSnowLoggable(): boolean;
   public obstructsRain(): boolean;
   private constructor();
}
//@ts-ignore
export class BlockRecipeCraftingComponent extends BlockComponent {
   public static readonly componentId = "minecraft:recipe_crafting";
   public readonly players: Array<Player>;
   public getCraftingContext(player: Player): (RecipeCraftingContext | undefined);
   private constructor();
}
//@ts-ignore
export class BlockRecipeProcessingComponent extends BlockComponent {
   public static readonly componentId = "minecraft:recipe_processing";
   public readonly inputSlotCount: number;
   public getInputItem(slot: number): (ItemStack | undefined);
   public getInputSlotEnabled(slot: number): boolean;
   public getOutputItem(): (ItemStack | undefined);
   public setInputItem(slot: number, item?: ItemStack): void;
   public setInputSlotEnabled(slot: number, enabled: boolean): void;
   private constructor();
}
//@ts-ignore
export class BlockRecordPlayerComponent extends BlockComponent {
   public static readonly componentId = "minecraft:record_player";
   public ejectRecord(): void;
   public getRecord(): (ItemStack | undefined);
   public isPlaying(): boolean;
   public pauseRecord(): void;
   public playRecord(): void;
   public setRecord(recordItemType?: ItemType | string, startPlaying?: boolean): void;
   private constructor();
}
//@ts-ignore
export class BlockRedstoneProducerComponent extends BlockComponent {
   public static readonly componentId = "minecraft:redstone_producer";
   public readonly power: number;
   public getConnectedFaces(): Array<Direction>;
   public getStronglyPoweredFace(): (Direction | undefined);
   private constructor();
}
//@ts-ignore
export class BlockSignComponent extends BlockComponent {
   public static readonly componentId = "minecraft:sign";
   public readonly isWaxed: boolean;
   public getRawText(side?: SignSide): (RawText | undefined);
   public getText(side?: SignSide): (string | undefined);
   public getTextDyeColor(side?: SignSide): (DyeColor | undefined);
   public setText(message: RawMessage | string, side?: SignSide): void;
   public setTextDyeColor(color?: DyeColor, side?: SignSide): void;
   public setWaxed(waxed: boolean): void;
   private constructor();
}
export class BlockStates {
   public static get(stateName: string): (BlockStateType | undefined);
   public static getAll(): Array<BlockStateType>;
   private constructor();
}
export class BlockStateType {
   public readonly id: string;
   public readonly validValues: Array<boolean | number | string>;
   private constructor();
}
export class BlockType {
   public readonly id: string;
   public readonly localizationKey: string;
   private constructor();
}
export class BlockTypes {
   public static get(typeName: string): (BlockType | undefined);
   public static getAll(): Array<BlockType>;
   private constructor();
}
//@ts-ignore
export class BlockVibrationPropertiesComponent extends BlockComponent {
   public static readonly componentId = "minecraft:vibration_properties";
   public getCanDampenVibrations(): boolean;
   public getCanOccludeVibrations(): boolean;
   private constructor();
}
//@ts-ignore
export class BlockVolume extends BlockVolumeBase {
   public from: Vector3;
   public to: Vector3;
   public constructor(from: Vector3, to: Vector3);
   public doesLocationTouchFaces(pos: Vector3): boolean;
   public doesVolumeTouchFaces(other: BlockVolume): boolean;
   public intersects(other: BlockVolume): BlockVolumeIntersection;
}
export class BlockVolumeBase {
   public getBlockLocationIterator(): BlockLocationIterator;
   public getBoundingBox(): BlockBoundingBox;
   public getCapacity(): number;
   public getClosest(count: number, location: Vector3): Array<Vector3>;
   public getFarthest(count: number, location: Vector3): Array<Vector3>;
   public getMax(): Vector3;
   public getMin(): Vector3;
   public getSpan(): Vector3;
   public isInside(location: Vector3): boolean;
   public translate(delta: Vector3): void;
   private constructor();
}
//@ts-ignore
export class ButtonPushAfterEvent extends BlockEvent {
   public readonly source: Entity;
   private constructor();
}
export class ButtonPushAfterEventSignal {
   public subscribe(callback: (arg0: ButtonPushAfterEvent)=>void): (arg0: ButtonPushAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ButtonPushAfterEvent)=>void): void;
   private constructor();
}
export class Camera {
   public readonly isValid: boolean;
   public addShake(shakeCameraOptions: CameraShakeOptions): void;
   public attachToEntity(attachCameraOptions?: CameraAttachOptions): void;
   public clear(): void;
   public fade(fadeCameraOptions?: CameraFadeOptions): void;
   public playAnimation(splineType: CatmullRomSpline | LinearSpline, cameraAnimationOptions: AnimationOptions): void;
   public setCamera(cameraPreset: string, setOptions?: CameraFixedBoomOptions | CameraSetFacingOptions | CameraSetLocationOptions | CameraSetPosOptions | CameraSetRotOptions | CameraTargetOptions): void;
   public setCameraWithEase(cameraPreset: string, easeOptions: EaseOptions): void;
   public setDefaultCamera(cameraPreset: string, easeOptions?: EaseOptions): void;
   public setFov(fovCameraOptions?: CameraFovOptions): void;
   public stopShaking(): void;
   private constructor();
}
//@ts-ignore
export class CarryOverBlockEntityDataFunction extends LootItemFunction {
   public readonly dynamicProperties: boolean;
   public readonly entityStorage: boolean;
   private constructor();
}
export class CatmullRomSpline {
   public controlPoints: Array<Vector3>;
   public constructor();
}
export class ChatSendAfterEvent {
   public readonly message: string;
   public readonly sender: Player;
   public readonly targets?: Array<Player>;
   private constructor();
}
export class ChatSendAfterEventSignal {
   public subscribe(callback: (arg0: ChatSendAfterEvent)=>void): (arg0: ChatSendAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ChatSendAfterEvent)=>void): void;
   private constructor();
}
export class ChatSendBeforeEvent {
   public cancel: boolean;
   public readonly message: string;
   public readonly sender: Player;
   public targets?: Array<Player>;
   private constructor();
}
export class ChatSendBeforeEventSignal {
   public subscribe(callback: (arg0: ChatSendBeforeEvent)=>void): (arg0: ChatSendBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: ChatSendBeforeEvent)=>void): void;
   private constructor();
}
export class ChunkLoadAfterEvent {
   public readonly chunkX: number;
   public readonly chunkZ: number;
   public readonly dimension: Dimension;
   private constructor();
}
export class ChunkLoadAfterEventSignal {
   public subscribe(callback: (arg0: ChunkLoadAfterEvent)=>void): (arg0: ChunkLoadAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ChunkLoadAfterEvent)=>void): void;
   private constructor();
}
export class ChunkUnloadAfterEvent {
   public readonly chunkX: number;
   public readonly chunkZ: number;
   public readonly dimension: Dimension;
   private constructor();
}
export class ChunkUnloadAfterEventSignal {
   public subscribe(callback: (arg0: ChunkUnloadAfterEvent)=>void): (arg0: ChunkUnloadAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ChunkUnloadAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class ClientSystemInfo extends SystemInfo {
   public readonly locale: string;
   public readonly maxRenderDistance: number;
   public readonly platformType: PlatformType;
   private constructor();
}
export class CommandResult {
   public readonly successCount: number;
   private constructor();
}
export class Component {
   public readonly isValid: boolean;
   public readonly typeId: string;
   private constructor();
}
export class Container {
   public readonly containerRules?: ContainerRules;
   public readonly emptySlotsCount: number;
   public readonly isValid: boolean;
   public readonly size: number;
   public readonly weight: number;
   public addItem(itemStack: ItemStack): (ItemStack | undefined);
   public clearAll(): void;
   public contains(itemStack: ItemStack): boolean;
   public find(itemStack: ItemStack): (number | undefined);
   public findLast(itemStack: ItemStack): (number | undefined);
   public firstEmptySlot(): (number | undefined);
   public firstItem(): (number | undefined);
   public getItem(slot: number): (ItemStack | undefined);
   public getSlot(slot: number): ContainerSlot;
   public moveItem(fromSlot: number, toSlot: number, toContainer: Container): void;
   public setItem(slot: number, itemStack?: ItemStack): void;
   public swapItems(slot: number, otherSlot: number, otherContainer: Container): void;
   public transferItem(fromSlot: number, toContainer: Container): (ItemStack | undefined);
   private constructor();
}
export class ContainerSlot {
   public amount: number;
   public readonly isStackable: boolean;
   public readonly isValid: boolean;
   public keepOnDeath: boolean;
   public lockMode: ItemLockMode;
   public readonly maxAmount: number;
   public nameTag?: string;
   public readonly type: ItemType;
   public readonly typeId: string;
   public clearDynamicProperties(): void;
   public getCanDestroy(): Array<string>;
   public getCanPlaceOn(): Array<string>;
   public getDynamicProperty(identifier: string): (boolean | number | number | string | Vector3 | undefined);
   public getDynamicPropertyIds(): Array<string>;
   public getDynamicPropertyTotalByteCount(): number;
   public getItem(): (ItemStack | undefined);
   public getLore(): Array<string>;
   public getRawLore(): Array<RawMessage>;
   public getTags(): Array<string>;
   public hasItem(): boolean;
   public hasTag(tag: string): boolean;
   public isStackableWith(itemStack: ItemStack): boolean;
   public setCanDestroy(blockIdentifiers?: Array<string>): void;
   public setCanPlaceOn(blockIdentifiers?: Array<string>): void;
   public setDynamicProperties(values: Record<string,boolean | number | number | string | Vector3 | undefined>): void;
   public setDynamicProperty(identifier: string, value?: boolean | number | number | string | Vector3): void;
   public setItem(itemStack?: ItemStack): void;
   public setLore(loreList?: Array<RawMessage | string>): void;
   private constructor();
}
export class CustomCommandOrigin {
   public readonly initiator?: Entity;
   public readonly sourceBlock?: Block;
   public readonly sourceEntity?: Entity;
   public readonly sourceType: CustomCommandSource;
   private constructor();
}
export class CustomCommandRegistry {
   public registerCommand(customCommand: CustomCommand, callback: ()=>(CustomCommandResult | undefined)): void;
   public registerEnum(name: string, values: Array<string>): void;
   private constructor();
}
export class CustomComponentParameters {
   public readonly params: unknown;
   private constructor();
}
//@ts-ignore
export class DamagedByEntityCondition extends LootItemCondition {
   public readonly entityType: string;
   private constructor();
}
export class DataDrivenEntityTriggerAfterEvent {
   public readonly entity: Entity;
   public readonly eventId: string;
   public getModifiers(): Array<DefinitionModifier>;
   private constructor();
}
export class DataDrivenEntityTriggerAfterEventSignal {
   public subscribe(callback: (arg0: DataDrivenEntityTriggerAfterEvent)=>void, options?: EntityDataDrivenTriggerEventOptions): (arg0: DataDrivenEntityTriggerAfterEvent)=>void;
   public unsubscribe(callback: (arg0: DataDrivenEntityTriggerAfterEvent)=>void): void;
   private constructor();
}
export class Dimension {
   public readonly heightRange: common.NumberRange;
   public readonly id: string;
   public readonly localizationKey: string;
   public readonly poiManager: PoiManager;
   public calculateClosestBiomeFromSeed(pos: Vector3, biomeToFind: BiomeType | string, options?: BiomeSearchOptions): (Vector3 | undefined);
   public cloneBlocks(beginLocation: Vector3, endLocation: Vector3, destination: Vector3, cloneMode: CloneMode, filter?: BlockFilter): void;
   public containsBiomes(volume: BlockVolumeBase, biomeFilter: BiomeFilter, isSuperset: boolean): boolean;
   public containsBlock(volume: BlockVolumeBase, filter: BlockFilter, allowUnloadedChunks?: boolean): boolean;
   public createExplosion(location: Vector3, radius: number, explosionOptions?: ExplosionOptions): boolean;
   public fillBlocks(volume: BlockVolumeBase, block: BlockPermutation | BlockType | string, options?: BlockFillOptions): ListBlockVolume;
   public getBiome(location: Vector3): BiomeType;
   public getBlock(location: Vector3): (Block | undefined);
   public getBlockAbove(location: Vector3, options?: BlockSearchOptions): (Block | undefined);
   public getBlockBelow(location: Vector3, options?: BlockSearchOptions): (Block | undefined);
   public getBlockFromRay(location: Vector3, direction: Vector3, options?: BlockRaycastOptions): (BlockRaycastHit | undefined);
   public getBlocks(volume: BlockVolumeBase, options: BlockQueryOptions, allowUnloadedChunks?: boolean): ListBlockVolume;
   public getEntities(options?: EntityQueryOptions): Array<Entity>;
   public getEntitiesAtBlockLocation(location: Vector3): Array<Entity>;
   public getEntitiesFromRay(location: Vector3, direction: Vector3, options?: EntityRaycastOptions): Array<EntityRaycastHit>;
   public getGeneratedStructures(location: Vector3): Array<string>;
   public getLightLevel(location: Vector3): number;
   public getPlayers(options?: EntityQueryOptions): Array<Player>;
   public getSkyLightLevel(location: Vector3): number;
   public getTopmostBlock(locationXZ: VectorXZ, minHeight?: number): (Block | undefined);
   public getWeather(): WeatherType;
   public isChunkLoaded(location: Vector3): boolean;
   public placeFeature(featureName: string, location: Vector3, shouldThrow?: boolean): boolean;
   public placeFeatureRule(featureRuleName: string, location: Vector3): boolean;
   public playSound(soundId: string, location: Entity | Vector3, soundOptions?: WorldSoundOptions): SoundInstance;
   public runCommand(commandString: string): CommandResult;
   public setBlockPermutation(location: Vector3, permutation: BlockPermutation): void;
   public setBlockType(location: Vector3, blockType: BlockType | string): void;
   public setWeather(weatherType: WeatherType, duration?: number): void;
   public spawnEntity(identifier: EntityType | string, location: Vector3, options?: SpawnEntityOptions): Entity;
   public spawnItem(itemStack: ItemStack, location: Vector3): Entity;
   public spawnParticle(effectName: string, location: Vector3, molangVariables?: MolangVariableMap): void;
   public spawnXp(location: Vector3, amount: number): void;
   public stopAllSounds(): void;
   public stopSound(soundId: string): void;
   private constructor();
}
export class DimensionRegistry {
   public registerCustomDimension(typeId: string): void;
   private constructor();
}
export class DimensionType {
   public readonly typeId: string;
   private constructor();
}
export class DimensionTypes {
   public static get(dimensionTypeId: string): (DimensionType | undefined);
   public static getAll(): Array<DimensionType>;
   private constructor();
}
export class Effect {
   public readonly amplifier: number;
   public readonly displayName: string;
   public readonly duration: number;
   public readonly isValid: boolean;
   public readonly typeId: string;
   private constructor();
}
export class EffectAddAfterEvent {
   public readonly effect: Effect;
   public readonly entity: Entity;
   private constructor();
}
export class EffectAddAfterEventSignal {
   public subscribe(callback: (arg0: EffectAddAfterEvent)=>void, options?: EntityEventOptions): (arg0: EffectAddAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EffectAddAfterEvent)=>void): void;
   private constructor();
}
export class EffectAddBeforeEvent {
   public cancel: boolean;
   public duration: number;
   public readonly effectType: string;
   public readonly entity: Entity;
   private constructor();
}
export class EffectAddBeforeEventSignal {
   public subscribe(callback: (arg0: EffectAddBeforeEvent)=>void): (arg0: EffectAddBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: EffectAddBeforeEvent)=>void): void;
   private constructor();
}
export class EffectType {
   public getName(): string;
   private constructor();
}
export class EffectTypes {
   public static get(identifier: string): (EffectType | undefined);
   public static getAll(): Array<EffectType>;
   private constructor();
}
//@ts-ignore
export class EmptyLootItem extends LootPoolEntry {
   private constructor();
}
export class EnchantInfo {
   public readonly enchantment: string;
   public readonly range: common.NumberRange;
   private constructor();
}
export class EnchantmentType {
   public readonly id: string;
   public readonly maxLevel: number;
   public constructor(enchantmentType: string);
}
export class EnchantmentTypes {
   public static get(enchantmentId: string): (EnchantmentType | undefined);
   public static getAll(): Array<EnchantmentType>;
   private constructor();
}
//@ts-ignore
export class EnchantRandomEquipmentFunction extends LootItemFunction {
   public readonly chance: number;
   private constructor();
}
//@ts-ignore
export class EnchantRandomlyFunction extends LootItemFunction {
   public readonly treasure: boolean;
   private constructor();
}
//@ts-ignore
export class EnchantWithLevelsFunction extends LootItemFunction {
   public readonly levels: common.NumberRange;
   public readonly treasure: boolean;
   private constructor();
}
export class Entity {
   public readonly dimension: Dimension;
   public readonly id: string;
   public readonly isClimbing: boolean;
   public readonly isFalling: boolean;
   public readonly isInWater: boolean;
   public readonly isOnGround: boolean;
   public readonly isPassengerOfBlock: boolean;
   public readonly isSleeping: boolean;
   public isSneaking: boolean;
   public readonly isSprinting: boolean;
   public readonly isSwimming: boolean;
   public readonly isValid: boolean;
   public readonly localizationKey: string;
   public readonly location: Vector3;
   public nameplateDepthTested: boolean;
   public nameplateRenderDistance: number;
   public nameTag: string;
   public readonly scoreboardIdentity?: ScoreboardIdentity;
   public readonly target?: Entity;
   public readonly typeId: string;
   public addEffect(effectType: EffectType | string, duration: number, options?: EntityEffectOptions): (Effect | undefined);
   public addItem(itemStack: ItemStack): (ItemStack | undefined);
   public addTag(tag: string): boolean;
   public applyDamage(amount: number, options?: EntityApplyDamageByProjectileOptions | EntityApplyDamageOptions): boolean;
   public applyImpulse(vector: Vector3): void;
   public applyKnockback(horizontalForce: VectorXZ, verticalStrength: number): void;
   public clearDynamicProperties(): void;
   public clearVelocity(): void;
   public extinguishFire(useEffects?: boolean): boolean;
   public getAABB(): AABB;
   public getAllBlocksStandingOn(options?: GetBlocksStandingOnOptions): Array<Block>;
   public getBlockFromViewDirection(options?: BlockRaycastOptions): (BlockRaycastHit | undefined);
   public getBlockStandingOn(options?: GetBlocksStandingOnOptions): (Block | undefined);
   public getComponent(componentId: string): (EntityComponent | undefined);
   public getComponents(): Array<EntityComponent>;
   public getDynamicProperty(identifier: string): (boolean | number | number | string | Vector3 | undefined);
   public getDynamicPropertyIds(): Array<string>;
   public getDynamicPropertyTotalByteCount(): number;
   public getEffect(effectType: EffectType | string): (Effect | undefined);
   public getEffects(): Array<Effect>;
   public getEntitiesFromViewDirection(options?: EntityRaycastOptions): Array<EntityRaycastHit>;
   public getHeadLocation(): Vector3;
   public getHitboxes(): Array<AABB>;
   public getItemInHandSlot(handSlot: HandSlot): (ItemStack | undefined);
   public getProperty(identifier: string): (boolean | number | string | undefined);
   public getRotation(): Vector2;
   public getTags(): Array<string>;
   public getVelocity(): Vector3;
   public getViewDirection(): Vector3;
   public hasComponent(componentId: string): boolean;
   public hasTag(tag: string): boolean;
   public isHoldingItem(predicate: (arg0: ItemStack)=>boolean): boolean;
   public kill(): boolean;
   public lookAt(targetLocation: Vector3): void;
   public matches(options: EntityQueryOptions): boolean;
   public playAnimation(animationName: string, options?: PlayAnimationOptions): void;
   public remove(): void;
   public removeEffect(effectType: EffectType | string): boolean;
   public removeTag(tag: string): boolean;
   public resetProperty(identifier: string): (boolean | number | string);
   public runCommand(commandString: string): CommandResult;
   public setDynamicProperties(values: Record<string,boolean | number | number | string | Vector3 | undefined>): void;
   public setDynamicProperty(identifier: string, value?: boolean | number | number | string | Vector3): void;
   public setItemInHandSlot(handSlot: HandSlot, itemStack?: ItemStack): void;
   public setOnFire(seconds: number, useEffects?: boolean): boolean;
   public setProperty(identifier: string, value: boolean | number | string): void;
   public setRotation(rotation: Vector2): void;
   public startPassengerOfBlock(blockPosition: Vector3, offset: Vector3, rotation: number, rotationLimit: number, emote: PassengerOfBlockEmoteType): void;
   public stopPassengerOfBlock(): void;
   public teleport(location: Vector3, teleportOptions?: TeleportOptions): void;
   public triggerEvent(eventName: string): void;
   public tryTeleport(location: Vector3, teleportOptions?: TeleportOptions): boolean;
   private constructor();
}
//@ts-ignore
export class EntityAddRiderComponent extends EntityComponent {
   public static readonly componentId = "minecraft:addrider";
   public readonly entityType: string;
   public readonly spawnEvent: string;
   private constructor();
}
//@ts-ignore
export class EntityAgeableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:ageable";
   public readonly duration: number;
   public readonly growUp: Trigger;
   public readonly transformToItem: string;
   public getDropItems(): Array<string>;
   public getFeedItems(): Array<EntityDefinitionFeedItem>;
   private constructor();
}
//@ts-ignore
export class EntityAttributeComponent extends EntityComponent {
   public readonly currentValue: number;
   public readonly defaultValue: number;
   public readonly effectiveMax: number;
   public readonly effectiveMin: number;
   public resetToDefaultValue(): void;
   public resetToMaxValue(): void;
   public resetToMinValue(): void;
   public setCurrentValue(value: number): boolean;
   private constructor();
}
//@ts-ignore
export class EntityBaseMovementComponent extends EntityComponent {
   public readonly maxTurn: number;
   private constructor();
}
//@ts-ignore
export class EntityBreathableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:breathable";
   public airSupply: number;
   public readonly breathesAir: boolean;
   public readonly breathesLava: boolean;
   public readonly breathesSolids: boolean;
   public readonly breathesWater: boolean;
   public readonly canBreathe: boolean;
   public readonly generatesBubbles: boolean;
   public readonly inhaleTime: number;
   public readonly suffocateTime: number;
   public readonly totalSupply: number;
   public getBreatheBlocks(): Array<BlockPermutation>;
   public getNonBreatheBlocks(): Array<BlockPermutation>;
   private constructor();
}
//@ts-ignore
export class EntityCanClimbComponent extends EntityComponent {
   public static readonly componentId = "minecraft:can_climb";
   private constructor();
}
//@ts-ignore
export class EntityCanFlyComponent extends EntityComponent {
   public static readonly componentId = "minecraft:can_fly";
   private constructor();
}
//@ts-ignore
export class EntityCanPowerJumpComponent extends EntityComponent {
   public static readonly componentId = "minecraft:can_power_jump";
   private constructor();
}
//@ts-ignore
export class EntityColor2Component extends EntityComponent {
   public static readonly componentId = "minecraft:color2";
   public readonly value: PaletteColor;
   private constructor();
}
//@ts-ignore
export class EntityColorComponent extends EntityComponent {
   public static readonly componentId = "minecraft:color";
   public value: number;
   private constructor();
}
//@ts-ignore
export class EntityComponent extends Component {
   public readonly entity: Entity;
   private constructor();
}
export class EntityContainerClosedAfterEvent {
   public readonly closeSource: ContainerAccessSource;
   public readonly entity: Entity;
   private constructor();
}
export class EntityContainerClosedAfterEventSignal {
   public subscribe(callback: (arg0: EntityContainerClosedAfterEvent)=>void, options?: EntityContainerAccessEventOptions): (arg0: EntityContainerClosedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityContainerClosedAfterEvent)=>void): void;
   private constructor();
}
export class EntityContainerOpenedAfterEvent {
   public readonly entity: Entity;
   public readonly openSource: ContainerAccessSource;
   private constructor();
}
export class EntityContainerOpenedAfterEventSignal {
   public subscribe(callback: (arg0: EntityContainerOpenedAfterEvent)=>void, options?: EntityContainerAccessEventOptions): (arg0: EntityContainerOpenedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityContainerOpenedAfterEvent)=>void): void;
   private constructor();
}
export class EntityDefinitionFeedItem {
   public readonly growth: number;
   public readonly item: string;
   public readonly resultItem?: string;
   private constructor();
}
export class EntityDieAfterEvent {
   public readonly damageSource: EntityDamageSource;
   public readonly deadEntity: Entity;
   private constructor();
}
export class EntityDieAfterEventSignal {
   public subscribe(callback: (arg0: EntityDieAfterEvent)=>void, options?: EntityEventOptions): (arg0: EntityDieAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityDieAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityEnderInventoryComponent extends EntityComponent {
   public static readonly componentId = "minecraft:ender_inventory";
   public readonly container: Container;
   private constructor();
}
//@ts-ignore
export class EntityEquippableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:equippable";
   public readonly totalArmor: number;
   public readonly totalToughness: number;
   public getEquipment(equipmentSlot: EquipmentSlot): (ItemStack | undefined);
   public getEquipmentSlot(equipmentSlot: EquipmentSlot): ContainerSlot;
   public setEquipment(equipmentSlot: EquipmentSlot, itemStack?: ItemStack): boolean;
   private constructor();
}
//@ts-ignore
export class EntityExhaustionComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:player.exhaustion";
   private constructor();
}
//@ts-ignore
export class EntityFireImmuneComponent extends EntityComponent {
   public static readonly componentId = "minecraft:fire_immune";
   private constructor();
}
//@ts-ignore
export class EntityFloatsInLiquidComponent extends EntityComponent {
   public static readonly componentId = "minecraft:floats_in_liquid";
   private constructor();
}
//@ts-ignore
export class EntityFlyingSpeedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:flying_speed";
   public value: number;
   private constructor();
}
//@ts-ignore
export class EntityFrictionModifierComponent extends EntityComponent {
   public static readonly componentId = "minecraft:friction_modifier";
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntityHasMarkVariantCondition extends LootItemCondition {
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntityHasVariantCondition extends LootItemCondition {
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntityHealableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:healable";
   public readonly forceUse: boolean;
   public getFeedItems(): Array<FeedItem>;
   private constructor();
}
export class EntityHealAfterEvent {
   public readonly healedEntity: Entity;
   public readonly healing: number;
   public readonly healSource: EntityHealSource;
   private constructor();
}
export class EntityHealAfterEventSignal {
   public subscribe(callback: (arg0: EntityHealAfterEvent)=>void, options?: EntityHealEventOptions): (arg0: EntityHealAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHealAfterEvent)=>void): void;
   private constructor();
}
export class EntityHealBeforeEvent {
   public cancel: boolean;
   public readonly healedEntity: Entity;
   public healing: number;
   public readonly healSource: EntityHealSource;
   private constructor();
}
export class EntityHealBeforeEventSignal {
   public subscribe(callback: (arg0: EntityHealBeforeEvent)=>void, options?: EntityHealEventOptions): (arg0: EntityHealBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHealBeforeEvent)=>void): void;
   private constructor();
}
export class EntityHealSource {
   public readonly cause: EntityHealCause;
   private constructor();
}
export class EntityHealthChangedAfterEvent {
   public readonly entity: Entity;
   public readonly newValue: number;
   public readonly oldValue: number;
   private constructor();
}
export class EntityHealthChangedAfterEventSignal {
   public subscribe(callback: (arg0: EntityHealthChangedAfterEvent)=>void, options?: EntityEventOptions): (arg0: EntityHealthChangedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHealthChangedAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityHealthComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:health";
   private constructor();
}
export class EntityHitBlockAfterEvent {
   public readonly blockFace: Direction;
   public readonly damagingEntity: Entity;
   public readonly hitBlock: Block;
   public readonly hitBlockPermutation: BlockPermutation;
   private constructor();
}
export class EntityHitBlockAfterEventSignal {
   public subscribe(callback: (arg0: EntityHitBlockAfterEvent)=>void, options?: EntityEventOptions): (arg0: EntityHitBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHitBlockAfterEvent)=>void): void;
   private constructor();
}
export class EntityHitEntityAfterEvent {
   public readonly damagingEntity: Entity;
   public readonly hitEntity: Entity;
   private constructor();
}
export class EntityHitEntityAfterEventSignal {
   public subscribe(callback: (arg0: EntityHitEntityAfterEvent)=>void, options?: EntityEventOptions): (arg0: EntityHitEntityAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHitEntityAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityHungerComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:player.hunger";
   private constructor();
}
export class EntityHurtAfterEvent {
   public readonly damage: number;
   public readonly damageSource: EntityDamageSource;
   public readonly hurtEntity: Entity;
   private constructor();
}
export class EntityHurtAfterEventSignal {
   public subscribe(callback: (arg0: EntityHurtAfterEvent)=>void, options?: EntityHurtAfterEventOptions): (arg0: EntityHurtAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHurtAfterEvent)=>void): void;
   private constructor();
}
export class EntityHurtBeforeEvent {
   public cancel: boolean;
   public damage: number;
   public readonly damageSource: EntityDamageSource;
   public readonly hurtEntity: Entity;
   private constructor();
}
export class EntityHurtBeforeEventSignal {
   public subscribe(callback: (arg0: EntityHurtBeforeEvent)=>void, options?: EntityHurtBeforeEventOptions): (arg0: EntityHurtBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: EntityHurtBeforeEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityInventoryComponent extends EntityComponent {
   public static readonly componentId = "minecraft:inventory";
   public readonly additionalSlotsPerStrength: number;
   public readonly canBeSiphonedFrom: boolean;
   public readonly container: Container;
   public readonly containerType: string;
   public readonly inventorySize: number;
   public readonly private: boolean;
   public readonly restrictToOwner: boolean;
   private constructor();
}
//@ts-ignore
export class EntityIsBabyComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_baby";
   private constructor();
}
//@ts-ignore
export class EntityIsChargedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_charged";
   private constructor();
}
//@ts-ignore
export class EntityIsChestedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_chested";
   private constructor();
}
//@ts-ignore
export class EntityIsDyeableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_dyeable";
   private constructor();
}
//@ts-ignore
export class EntityIsHiddenWhenInvisibleComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_hidden_when_invisible";
   private constructor();
}
//@ts-ignore
export class EntityIsIgnitedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_ignited";
   private constructor();
}
//@ts-ignore
export class EntityIsIllagerCaptainComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_illager_captain";
   private constructor();
}
//@ts-ignore
export class EntityIsSaddledComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_saddled";
   private constructor();
}
//@ts-ignore
export class EntityIsShakingComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_shaking";
   private constructor();
}
//@ts-ignore
export class EntityIsShearedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_sheared";
   private constructor();
}
//@ts-ignore
export class EntityIsStackableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_stackable";
   private constructor();
}
//@ts-ignore
export class EntityIsStunnedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_stunned";
   private constructor();
}
//@ts-ignore
export class EntityIsTamedComponent extends EntityComponent {
   public static readonly componentId = "minecraft:is_tamed";
   public readonly tamedToPlayer?: Player;
   public readonly tamedToPlayerId?: string;
   private constructor();
}
//@ts-ignore
export class EntityItemComponent extends EntityComponent {
   public static readonly componentId = "minecraft:item";
   public readonly itemStack: ItemStack;
   private constructor();
}
export class EntityItemDropAfterEvent {
   public readonly entity: Entity;
   public readonly items: Array<Entity>;
   private constructor();
}
export class EntityItemDropAfterEventSignal {
   public subscribe(callback: (arg0: EntityItemDropAfterEvent)=>void, options?: EntityItemDropEventOptions): (arg0: EntityItemDropAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityItemDropAfterEvent)=>void): void;
   private constructor();
}
export class EntityItemPickupAfterEvent {
   public readonly entity: Entity;
   public readonly items: Array<ItemStack>;
   private constructor();
}
export class EntityItemPickupAfterEventSignal {
   public subscribe(callback: (arg0: EntityItemPickupAfterEvent)=>void, options?: EntityItemPickupEventOptions): (arg0: EntityItemPickupAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityItemPickupAfterEvent)=>void): void;
   private constructor();
}
export class EntityItemPickupBeforeEvent {
   public cancel: boolean;
   public readonly entity: Entity;
   public readonly item: Entity;
   private constructor();
}
export class EntityItemPickupBeforeEventSignal {
   public subscribe(callback: (arg0: EntityItemPickupBeforeEvent)=>void, options?: EntityItemPickupEventOptions): (arg0: EntityItemPickupBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: EntityItemPickupBeforeEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityKilledCondition extends LootItemCondition {
   public readonly entityType: string;
   private constructor();
}
//@ts-ignore
export class EntityLavaMovementComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:lava_movement";
   private constructor();
}
//@ts-ignore
export class EntityLeashableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:leashable";
   public readonly canBeStolen: boolean;
   public readonly hardDistance: number;
   public readonly isLeashed: boolean;
   public readonly leashHolder?: Entity;
   public readonly leashHolderEntityId?: string;
   public readonly maxDistance: number;
   public readonly softDistance: number;
   public leashTo(leashHolder: Entity): void;
   public unleash(): void;
   private constructor();
}
export class EntityLoadAfterEvent {
   public entity: Entity;
   private constructor();
}
export class EntityLoadAfterEventSignal {
   public subscribe(callback: (arg0: EntityLoadAfterEvent)=>void): (arg0: EntityLoadAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityLoadAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityMarkVariantComponent extends EntityComponent {
   public static readonly componentId = "minecraft:mark_variant";
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntityMovementAmphibiousComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.amphibious";
   private constructor();
}
//@ts-ignore
export class EntityMovementBasicComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.basic";
   private constructor();
}
//@ts-ignore
export class EntityMovementComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:movement";
   private constructor();
}
//@ts-ignore
export class EntityMovementFlyComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.fly";
   private constructor();
}
//@ts-ignore
export class EntityMovementGenericComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.generic";
   private constructor();
}
//@ts-ignore
export class EntityMovementGlideComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.glide";
   public readonly speedWhenTurning: number;
   public readonly startSpeed: number;
   private constructor();
}
//@ts-ignore
export class EntityMovementHoverComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.hover";
   private constructor();
}
//@ts-ignore
export class EntityMovementJumpComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.jump";
   private constructor();
}
//@ts-ignore
export class EntityMovementSkipComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.skip";
   private constructor();
}
//@ts-ignore
export class EntityMovementSwayComponent extends EntityBaseMovementComponent {
   public static readonly componentId = "minecraft:movement.sway";
   public readonly swayAmplitude: number;
   public readonly swayFrequency: number;
   private constructor();
}
//@ts-ignore
export class EntityNavigationClimbComponent extends EntityNavigationComponent {
   public static readonly componentId = "minecraft:navigation.climb";
   private constructor();
}
//@ts-ignore
export class EntityNavigationComponent extends EntityComponent {
   public readonly avoidDamageBlocks: boolean;
   public readonly avoidPortals: boolean;
   public readonly avoidSun: boolean;
   public readonly avoidWater: boolean;
   public readonly canBreach: boolean;
   public readonly canBreakDoors: boolean;
   public readonly canFloat: boolean;
   public readonly canJump: boolean;
   public readonly canOpenDoors: boolean;
   public readonly canOpenIronDoors: boolean;
   public readonly canPassDoors: boolean;
   public readonly canPathFromAir: boolean;
   public readonly canPathOverLava: boolean;
   public readonly canPathOverWater: boolean;
   public readonly canSink: boolean;
   public readonly canSwim: boolean;
   public readonly canWalk: boolean;
   public readonly canWalkInLava: boolean;
   public readonly isAmphibious: boolean;
   private constructor();
}
//@ts-ignore
export class EntityNavigationFloatComponent extends EntityNavigationComponent {
   public static readonly componentId = "minecraft:navigation.float";
   private constructor();
}
//@ts-ignore
export class EntityNavigationFlyComponent extends EntityNavigationComponent {
   public static readonly componentId = "minecraft:navigation.fly";
   private constructor();
}
//@ts-ignore
export class EntityNavigationGenericComponent extends EntityNavigationComponent {
   public static readonly componentId = "minecraft:navigation.generic";
   private constructor();
}
//@ts-ignore
export class EntityNavigationHoverComponent extends EntityNavigationComponent {
   public static readonly componentId = "minecraft:navigation.hover";
   private constructor();
}
//@ts-ignore
export class EntityNavigationWalkComponent extends EntityNavigationComponent {
   public static readonly componentId = "minecraft:navigation.walk";
   private constructor();
}
//@ts-ignore
export class EntityNpcComponent extends EntityComponent {
   public static readonly componentId = "minecraft:npc";
   public defaultScene: string;
   public name: string;
   public skinIndex: number;
   private constructor();
}
//@ts-ignore
export class EntityOnFireComponent extends EntityComponent {
   public static readonly componentId = "minecraft:onfire";
   public readonly onFireTicksRemaining: number;
   private constructor();
}
//@ts-ignore
export class EntityProjectileComponent extends EntityComponent {
   public static readonly componentId = "minecraft:projectile";
   public airInertia: number;
   public catchFireOnHurt: boolean;
   public critParticlesOnProjectileHurt: boolean;
   public destroyOnProjectileHurt: boolean;
   public gravity: number;
   public hitEntitySound?: string;
   public hitGroundSound?: string;
   public hitParticle?: string;
   public lightningStrikeOnHit: boolean;
   public liquidInertia: number;
   public onFireTime: number;
   public owner?: Entity;
   public shouldBounceOnHit: boolean;
   public stopOnHit: boolean;
   public shoot(velocity: Vector3, options?: ProjectileShootOptions): void;
   private constructor();
}
//@ts-ignore
export class EntityPushThroughComponent extends EntityComponent {
   public static readonly componentId = "minecraft:push_through";
   public readonly value: number;
   private constructor();
}
export class EntityRemoveAfterEvent {
   public readonly removedEntityId: string;
   public readonly typeId: string;
   private constructor();
}
export class EntityRemoveAfterEventSignal {
   public subscribe(callback: (arg0: EntityRemoveAfterEvent)=>void, options?: EntityEventOptions): (arg0: EntityRemoveAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityRemoveAfterEvent)=>void): void;
   private constructor();
}
export class EntityRemoveBeforeEvent {
   public readonly removedEntity: Entity;
   private constructor();
}
export class EntityRemoveBeforeEventSignal {
   public subscribe(callback: (arg0: EntityRemoveBeforeEvent)=>void): (arg0: EntityRemoveBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: EntityRemoveBeforeEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityRideableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:rideable";
   public readonly controllingSeat: number;
   public readonly crouchingSkipInteract: boolean;
   public readonly interactText: string;
   public readonly passengerMaxWidth: number;
   public readonly pullInEntities: boolean;
   public readonly riderCanInteract: boolean;
   public readonly seatCount: number;
   public addRider(rider: Entity): boolean;
   public ejectRider(rider: Entity): void;
   public ejectRiders(): void;
   public getFamilyTypes(): Array<string>;
   public getRiders(): Array<Entity>;
   public getSeats(): Array<Seat>;
   private constructor();
}
//@ts-ignore
export class EntityRidingComponent extends EntityComponent {
   public static readonly componentId = "minecraft:riding";
   public readonly entityRidingOn: Entity;
   private constructor();
}
//@ts-ignore
export class EntitySaturationComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:player.saturation";
   private constructor();
}
//@ts-ignore
export class EntityScaleComponent extends EntityComponent {
   public static readonly componentId = "minecraft:scale";
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntitySkinIdComponent extends EntityComponent {
   public static readonly componentId = "minecraft:skin_id";
   public readonly value: number;
   private constructor();
}
export class EntitySpawnAfterEvent {
   public readonly cause: EntityInitializationCause;
   public entity: Entity;
   private constructor();
}
export class EntitySpawnAfterEventSignal {
   public subscribe(callback: (arg0: EntitySpawnAfterEvent)=>void): (arg0: EntitySpawnAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntitySpawnAfterEvent)=>void): void;
   private constructor();
}
export class EntitySpawnCallbackArgs {
   public readonly dimensionLocation: DimensionLocation;
   public readonly spawnReason: EntitySpawnReason;
   public readonly spawnType: EntitySpawnType;
   private constructor();
}
export class EntitySpawnType {
   public readonly entityId: string;
   public readonly height: number;
   public readonly isImmuneFire: boolean;
   public readonly isSummonable: boolean;
   public readonly spawnCategory: EntitySpawnCategory;
   public readonly width: number;
   public getSpawnAABB(position: Vector3): AABB;
   public isBlockDangerous(block: Block): boolean;
   private constructor();
}
export class EntityStartSneakingAfterEvent {
   public readonly entity: Entity;
   private constructor();
}
export class EntityStartSneakingAfterEventSignal {
   public subscribe(callback: (arg0: EntityStartSneakingAfterEvent)=>void, options?: EntitySneakingChangedEventOptions): (arg0: EntityStartSneakingAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityStartSneakingAfterEvent)=>void): void;
   private constructor();
}
export class EntityStopSneakingAfterEvent {
   public readonly entity: Entity;
   private constructor();
}
export class EntityStopSneakingAfterEventSignal {
   public subscribe(callback: (arg0: EntityStopSneakingAfterEvent)=>void, options?: EntitySneakingChangedEventOptions): (arg0: EntityStopSneakingAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityStopSneakingAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityStrengthComponent extends EntityComponent {
   public static readonly componentId = "minecraft:strength";
   public readonly max: number;
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntityTameableComponent extends EntityComponent {
   public static readonly componentId = "minecraft:tameable";
   public readonly getTameItems: Array<ItemStack>;
   public readonly isTamed: boolean;
   public readonly probability: number;
   public readonly tamedToPlayer?: Player;
   public readonly tamedToPlayerId?: string;
   public tame(player: Player): boolean;
   private constructor();
}
export class EntityTamedAfterEvent {
   public readonly entity: Entity;
   public readonly tamingEntity: Entity;
   private constructor();
}
export class EntityTamedAfterEventSignal {
   public subscribe(callback: (arg0: EntityTamedAfterEvent)=>void, options?: EntityTamedEventOptions): (arg0: EntityTamedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityTamedAfterEvent)=>void): void;
   private constructor();
}
export class EntityTamedBeforeEvent {
   public cancel: boolean;
   public readonly entity: Entity;
   public readonly tamingEntity: Entity;
   private constructor();
}
export class EntityTamedBeforeEventSignal {
   public subscribe(callback: (arg0: EntityTamedBeforeEvent)=>void, options?: EntityTamedEventOptions): (arg0: EntityTamedBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: EntityTamedBeforeEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityTameMountComponent extends EntityComponent {
   public static readonly componentId = "minecraft:tamemount";
   public readonly isTamed: boolean;
   public readonly isTamedToPlayer: boolean;
   public readonly tamedToPlayer?: Player;
   public readonly tamedToPlayerId?: string;
   public tame(showParticles: boolean): void;
   public tameToPlayer(showParticles: boolean, player: Player): boolean;
   private constructor();
}
export class EntityType {
   public readonly id: string;
   public readonly localizationKey: string;
   private constructor();
}
//@ts-ignore
export class EntityTypeFamilyComponent extends EntityComponent {
   public static readonly componentId = "minecraft:type_family";
   public getTypeFamilies(): Array<string>;
   public hasTypeFamily(typeFamily: string): boolean;
   private constructor();
}
export class EntityTypes {
   public static get(identifier: string): (EntityType | undefined);
   public static getAll(): Array<EntityType>;
   private constructor();
}
//@ts-ignore
export class EntityUnderwaterMovementComponent extends EntityAttributeComponent {
   public static readonly componentId = "minecraft:underwater_movement";
   private constructor();
}
export class EntityUpgradeAfterEvent {
   public readonly entity: Entity;
   public readonly upgradeId: string;
   public getModifiers(): Array<DefinitionModifier>;
   private constructor();
}
export class EntityUpgradeAfterEventSignal {
   public subscribe(callback: (arg0: EntityUpgradeAfterEvent)=>void, options?: EntityDataDrivenTriggerEventOptions): (arg0: EntityUpgradeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: EntityUpgradeAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class EntityVariantComponent extends EntityComponent {
   public static readonly componentId = "minecraft:variant";
   public readonly value: number;
   private constructor();
}
//@ts-ignore
export class EntityWantsJockeyComponent extends EntityComponent {
   public static readonly componentId = "minecraft:wants_jockey";
   private constructor();
}
//@ts-ignore
export class EntityWaypoint extends Waypoint {
   public readonly entity: Entity;
   public readonly entityRules: EntityVisibilityRules;
   public constructor(entity: Entity, textureSelector: WaypointTextureSelector, entityRules: EntityVisibilityRules, color?: RGB);
}
//@ts-ignore
export class ExplorationMapFunction extends LootItemFunction {
   public readonly destination: string;
   private constructor();
}
export class ExplosionAfterEvent {
   public readonly dimension: Dimension;
   public readonly source?: Entity;
   public getImpactedBlocks(): Array<Block>;
   private constructor();
}
export class ExplosionAfterEventSignal {
   public subscribe(callback: (arg0: ExplosionAfterEvent)=>void): (arg0: ExplosionAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ExplosionAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class ExplosionBeforeEvent extends ExplosionAfterEvent {
   public cancel: boolean;
   public setImpactedBlocks(blocks: Array<Block>): void;
   private constructor();
}
export class ExplosionBeforeEventSignal {
   public subscribe(callback: (arg0: ExplosionBeforeEvent)=>void): (arg0: ExplosionBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: ExplosionBeforeEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class ExplosionDecayFunction extends LootItemFunction {
   private constructor();
}
export class FeedItem {
   public readonly healAmount: number;
   public readonly item: string;
   public readonly resultItem?: string;
   public getEffects(): Array<FeedItemEffect>;
   private constructor();
}
export class FeedItemEffect {
   public readonly amplifier: number;
   public readonly chance: number;
   public readonly duration: number;
   public readonly name: string;
   private constructor();
}
//@ts-ignore
export class FillContainerFunction extends LootItemFunction {
   public readonly lootTable: string;
   private constructor();
}
export class FluidContainer {
   public static readonly maxFillLevel = 6;
   public static readonly minFillLevel = 0;
   private constructor();
}
export class FogSettings {
   public getStack(): Array<string>;
   public getTags(): Array<string>;
   public pop(tag?: string): (string | undefined);
   public push(fogId: string, tag?: string): number;
   public remove(tag?: string): boolean;
   public setStack(fogIds: Array<string>, tag?: string): void;
   private constructor();
}
export class GameRuleChangeAfterEvent {
   public readonly rule: GameRule;
   public readonly value: boolean | number;
   private constructor();
}
export class GameRuleChangeAfterEventSignal {
   public subscribe(callback: (arg0: GameRuleChangeAfterEvent)=>void): (arg0: GameRuleChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: GameRuleChangeAfterEvent)=>void): void;
   private constructor();
}
export class GameRules {
   public commandBlockOutput: boolean;
   public commandBlocksEnabled: boolean;
   public doDayLightCycle: boolean;
   public doEntityDrops: boolean;
   public doFireTick: boolean;
   public doImmediateRespawn: boolean;
   public doInsomnia: boolean;
   public doLimitedCrafting: boolean;
   public doMobLoot: boolean;
   public doMobSpawning: boolean;
   public doTileDrops: boolean;
   public doWeatherCycle: boolean;
   public drowningDamage: boolean;
   public fallDamage: boolean;
   public fireDamage: boolean;
   public freezeDamage: boolean;
   public functionCommandLimit: number;
   public keepInventory: boolean;
   public maxCommandChainLength: number;
   public mobGriefing: boolean;
   public naturalRegeneration: boolean;
   public playersSleepingPercentage: number;
   public playerWaypoints: PlayerWaypointsMode;
   public projectilesCanBreakBlocks: boolean;
   public pvp: boolean;
   public randomTickSpeed: number;
   public recipesUnlock: boolean;
   public respawnBlocksExplode: boolean;
   public sendCommandFeedback: boolean;
   public showBorderEffect: boolean;
   public showCoordinates: boolean;
   public showDaysPlayed: boolean;
   public showDeathMessages: boolean;
   public showRecipeMessages: boolean;
   public showTags: boolean;
   public spawnRadius: number;
   public tntExplodes: boolean;
   public tntExplosionDropDecay: boolean;
   private constructor();
}
export class InputInfo {
   public readonly lastInputModeUsed: InputMode;
   public readonly touchOnlyAffectsHotbar: boolean;
   public getButtonState(button: InputButton): ButtonState;
   public getMovementVector(): Vector2;
   private constructor();
}
//@ts-ignore
export class IsBabyCondition extends LootItemCondition {
   private constructor();
}
export class ISerializable {
   private constructor();
}
//@ts-ignore
export class ItemBlockDynamicPropertiesComponent extends ItemComponent {
   public static readonly componentId = "minecraft:block_dynamic_properties";
   public get(key: string): (boolean | number | number | string | Vector3 | undefined);
   public set(key: string, value?: boolean | number | number | string | Vector3): void;
   public totalByteCount(): number;
   private constructor();
}
//@ts-ignore
export class ItemBlockEntityStorageComponent extends ItemComponent {
   public static readonly componentId = "minecraft:block_entity_storage";
   public getEntities(): Array<BlockEntityStorageInfo>;
   public release(entityId: string, location: DimensionLocation): Entity;
   public remove(entityId: string): void;
   public size(): number;
   public store(entity: Entity): string;
   public totalSize(): number;
   public transfer(entityId: string, targetBlock: Block): void;
   private constructor();
}
//@ts-ignore
export class ItemBookComponent extends ItemComponent {
   public static readonly componentId = "minecraft:book";
   public readonly author?: string;
   public readonly contents: Array<string | undefined>;
   public readonly isSigned: boolean;
   public readonly pageCount: number;
   public readonly rawContents: Array<RawMessage | undefined>;
   public readonly title?: string;
   public getPageContent(pageIndex: number): (string | undefined);
   public getRawPageContent(pageIndex: number): (RawMessage | undefined);
   public insertPage(pageIndex: number, content: Array<RawMessage | string> | RawMessage | string): void;
   public removePage(pageIndex: number): void;
   public setContents(contents: Array<Array<RawMessage | string> | RawMessage | string>): void;
   public setPageContent(pageIndex: number, content: Array<RawMessage | string> | RawMessage | string): void;
   public signBook(title: string, author: string): void;
   private constructor();
}
export class ItemCompleteUseAfterEvent {
   public readonly handSlot: HandSlot;
   public readonly itemStack: ItemStack;
   public readonly source: Player;
   public readonly useDuration: number;
   private constructor();
}
export class ItemCompleteUseAfterEventSignal {
   public subscribe(callback: (arg0: ItemCompleteUseAfterEvent)=>void): (arg0: ItemCompleteUseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemCompleteUseAfterEvent)=>void): void;
   private constructor();
}
export class ItemCompleteUseEvent {
   public readonly itemStack: ItemStack;
   public readonly source: Player;
   private constructor();
}
//@ts-ignore
export class ItemComponent extends Component {
   private constructor();
}
export class ItemComponentBeforeDurabilityDamageEvent {
   public readonly attackingEntity: Entity;
   public durabilityDamage: number;
   public readonly hitEntity: Entity;
   public itemStack?: ItemStack;
   private constructor();
}
//@ts-ignore
export class ItemComponentCompleteUseEvent extends ItemCompleteUseEvent {
   private constructor();
}
export class ItemComponentConsumeEvent {
   public readonly itemStack: ItemStack;
   public readonly source: Entity;
   private constructor();
}
export class ItemComponentHitEntityEvent {
   public readonly attackingEntity: Entity;
   public readonly hadEffect: boolean;
   public readonly hitEntity: Entity;
   public readonly itemStack?: ItemStack;
   private constructor();
}
export class ItemComponentMineBlockEvent {
   public readonly block: Block;
   public readonly itemStack?: ItemStack;
   public readonly minedBlockPermutation: BlockPermutation;
   public readonly source: Entity;
   private constructor();
}
export class ItemComponentRegistry {
   public registerCustomComponent(name: string, itemCustomComponent: ItemCustomComponent): void;
   private constructor();
}
export class ItemComponentReleaseUseEvent {
   public readonly itemStack: ItemStack;
   public readonly remainingUseDuration: number;
   public readonly source: Player;
   private constructor();
}
export class ItemComponentUseEvent {
   public readonly handSlot: HandSlot;
   public readonly itemStack?: ItemStack;
   public readonly source: Player;
   private constructor();
}
//@ts-ignore
export class ItemComponentUseOnEvent extends ItemUseOnEvent {
   public readonly handSlot: HandSlot;
   public readonly source: Entity;
   public readonly usedOnBlockPermutation: BlockPermutation;
   private constructor();
}
//@ts-ignore
export class ItemCompostableComponent extends ItemComponent {
   public static readonly componentId = "minecraft:compostable";
   public readonly compostingChance: number;
   private constructor();
}
//@ts-ignore
export class ItemCooldownComponent extends ItemComponent {
   public static readonly componentId = "minecraft:cooldown";
   public readonly cooldownCategory: string;
   public readonly cooldownTicks: number;
   public getCooldownTicksRemaining(player: Player): number;
   public isCooldownCategory(cooldownCategory: string): boolean;
   public startCooldown(player: Player): void;
   private constructor();
}
//@ts-ignore
export class ItemCustomComponentInstance extends ItemComponent {
   public readonly customComponentParameters: CustomComponentParameters;
   private constructor();
}
//@ts-ignore
export class ItemDurabilityComponent extends ItemComponent {
   public static readonly componentId = "minecraft:durability";
   public damage: number;
   public readonly maxDurability: number;
   public unbreakable: boolean;
   public getDamageChance(unbreakingEnchantmentLevel?: number): number;
   public getDamageChanceRange(): common.NumberRange;
   private constructor();
}
//@ts-ignore
export class ItemDyeableComponent extends ItemComponent {
   public static readonly componentId = "minecraft:dyeable";
   public color?: RGB;
   public readonly defaultColor?: RGB;
   private constructor();
}
//@ts-ignore
export class ItemEnchantableComponent extends ItemComponent {
   public static readonly componentId = "minecraft:enchantable";
   public readonly slots: Array<EnchantmentSlot>;
   public addEnchantment(enchantment: Enchantment): void;
   public addEnchantments(enchantments: Array<Enchantment>): void;
   public canAddEnchantment(enchantment: Enchantment): boolean;
   public getEnchantment(enchantmentType: EnchantmentType | string): (Enchantment | undefined);
   public getEnchantments(): Array<Enchantment>;
   public hasEnchantment(enchantmentType: EnchantmentType | string): boolean;
   public removeAllEnchantments(): void;
   public removeEnchantment(enchantmentType: EnchantmentType | string): void;
   private constructor();
}
//@ts-ignore
export class ItemFoodComponent extends ItemComponent {
   public static readonly componentId = "minecraft:food";
   public readonly canAlwaysEat: boolean;
   public readonly nutrition: number;
   public readonly saturationModifier: number;
   public readonly usingConvertsTo: string;
   private constructor();
}
//@ts-ignore
export class ItemInventoryComponent extends ItemComponent {
   public static readonly componentId = "minecraft:inventory";
   public readonly container: Container;
   private constructor();
}
//@ts-ignore
export class ItemPotionComponent extends ItemComponent {
   public static readonly componentId = "minecraft:potion";
   public readonly potionDeliveryType: PotionDeliveryType;
   public readonly potionEffectType: PotionEffectType;
   private constructor();
}
export class ItemReleaseUseAfterEvent {
   public readonly handSlot?: HandSlot;
   public readonly itemStack?: ItemStack;
   public readonly source: Player;
   public readonly useDuration: number;
   private constructor();
}
export class ItemReleaseUseAfterEventSignal {
   public subscribe(callback: (arg0: ItemReleaseUseAfterEvent)=>void): (arg0: ItemReleaseUseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemReleaseUseAfterEvent)=>void): void;
   private constructor();
}
export class ItemStack {
   public amount: number;
   public readonly isStackable: boolean;
   public keepOnDeath: boolean;
   public readonly localizationKey: string;
   public lockMode: ItemLockMode;
   public readonly maxAmount: number;
   public nameTag?: string;
   public readonly type: ItemType;
   public readonly typeId: string;
   public readonly weight: number;
   public clearDynamicProperties(): void;
   public clone(): ItemStack;
   public constructor(itemType: ItemType | string, amount?: number);
   public getCanDestroy(): Array<string>;
   public getCanPlaceOn(): Array<string>;
   public getComponent(componentId: string): (ItemComponent | undefined);
   public getComponents(): Array<ItemComponent>;
   public getDynamicProperty(identifier: string): (boolean | number | number | string | Vector3 | undefined);
   public getDynamicPropertyIds(): Array<string>;
   public getDynamicPropertyTotalByteCount(): number;
   public getLore(): Array<string>;
   public getRawLore(): Array<RawMessage>;
   public getTags(): Array<string>;
   public hasComponent(componentId: string): boolean;
   public hasTag(tag: string): boolean;
   public isStackableWith(itemStack: ItemStack): boolean;
   public matches(itemName: string, states?: Record<string,boolean | number | string>): boolean;
   public setCanDestroy(blockIdentifiers?: Array<string>): void;
   public setCanPlaceOn(blockIdentifiers?: Array<string>): void;
   public setDynamicProperties(values: Record<string,boolean | number | number | string | Vector3 | undefined>): void;
   public setDynamicProperty(identifier: string, value?: boolean | number | number | string | Vector3): void;
   public setLore(loreList?: Array<RawMessage | string>): void;
}
export class ItemStartUseAfterEvent {
   public readonly handSlot: HandSlot;
   public readonly itemStack: ItemStack;
   public readonly source: Player;
   public readonly useDuration: number;
   private constructor();
}
export class ItemStartUseAfterEventSignal {
   public subscribe(callback: (arg0: ItemStartUseAfterEvent)=>void): (arg0: ItemStartUseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemStartUseAfterEvent)=>void): void;
   private constructor();
}
export class ItemStartUseOnAfterEvent {
   public readonly block: Block;
   public readonly blockFace: Direction;
   public readonly itemStack?: ItemStack;
   public readonly source: Player;
   private constructor();
}
export class ItemStartUseOnAfterEventSignal {
   public subscribe(callback: (arg0: ItemStartUseOnAfterEvent)=>void): (arg0: ItemStartUseOnAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemStartUseOnAfterEvent)=>void): void;
   private constructor();
}
export class ItemStopUseAfterEvent {
   public readonly handSlot?: HandSlot;
   public readonly itemStack?: ItemStack;
   public readonly source: Player;
   public readonly useDuration: number;
   private constructor();
}
export class ItemStopUseAfterEventSignal {
   public subscribe(callback: (arg0: ItemStopUseAfterEvent)=>void): (arg0: ItemStopUseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemStopUseAfterEvent)=>void): void;
   private constructor();
}
export class ItemStopUseOnAfterEvent {
   public readonly block: Block;
   public readonly itemStack?: ItemStack;
   public readonly source: Player;
   private constructor();
}
export class ItemStopUseOnAfterEventSignal {
   public subscribe(callback: (arg0: ItemStopUseOnAfterEvent)=>void): (arg0: ItemStopUseOnAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemStopUseOnAfterEvent)=>void): void;
   private constructor();
}
export class ItemType {
   public readonly id: string;
   public readonly localizationKey: string;
   private constructor();
}
export class ItemTypes {
   public static get(itemId: string): (ItemType | undefined);
   public static getAll(): Array<ItemType>;
   private constructor();
}
export class ItemUseAfterEvent {
   public readonly handSlot: HandSlot;
   public itemStack: ItemStack;
   public readonly source: Player;
   private constructor();
}
export class ItemUseAfterEventSignal {
   public subscribe(callback: (arg0: ItemUseAfterEvent)=>void): (arg0: ItemUseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ItemUseAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class ItemUseBeforeEvent extends ItemUseAfterEvent {
   public cancel: boolean;
   private constructor();
}
export class ItemUseBeforeEventSignal {
   public subscribe(callback: (arg0: ItemUseBeforeEvent)=>void): (arg0: ItemUseBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: ItemUseBeforeEvent)=>void): void;
   private constructor();
}
export class ItemUseOnEvent {
   public readonly block: Block;
   public readonly blockFace: Direction;
   public readonly faceLocation: Vector3;
   public readonly itemStack: ItemStack;
   private constructor();
}
//@ts-ignore
export class KilledByEntityCondition extends LootItemCondition {
   public readonly entityType: string;
   private constructor();
}
//@ts-ignore
export class KilledByPlayerCondition extends LootItemCondition {
   private constructor();
}
//@ts-ignore
export class KilledByPlayerOrPetsCondition extends LootItemCondition {
   private constructor();
}
//@ts-ignore
export class LeverActionAfterEvent extends BlockEvent {
   public readonly isPowered: boolean;
   public readonly player: Player;
   private constructor();
}
export class LeverActionAfterEventSignal {
   public subscribe(callback: (arg0: LeverActionAfterEvent)=>void): (arg0: LeverActionAfterEvent)=>void;
   public unsubscribe(callback: (arg0: LeverActionAfterEvent)=>void): void;
   private constructor();
}
export class LinearSpline {
   public controlPoints: Array<Vector3>;
   public constructor();
}
//@ts-ignore
export class ListBlockVolume extends BlockVolumeBase {
   public add(locations: Array<Vector3>): void;
   public constructor(locations: Array<Vector3>);
   public remove(locations: Array<Vector3>): void;
}
//@ts-ignore
export class LocationWaypoint extends Waypoint {
   public constructor(dimensionLocation: DimensionLocation, textureSelector: WaypointTextureSelector, color?: RGB);
   public setDimensionLocation(dimensionLocation: DimensionLocation): void;
}
export class LocatorBar {
   public readonly count: number;
   public readonly maxCount: number;
   public addWaypoint(waypoint: Waypoint): void;
   public getAllWaypoints(): Array<Waypoint>;
   public hasWaypoint(waypoint: Waypoint): boolean;
   public removeAllWaypoints(): void;
   public removeWaypoint(waypoint: Waypoint): void;
   private constructor();
}
//@ts-ignore
export class LootAlternativesEntry extends LootPoolEntry {
   public readonly children: Array<LootPoolEntry>;
   public readonly conditions: Array<LootItemCondition>;
   private constructor();
}
//@ts-ignore
export class LootingEnchantFunction extends LootItemFunction {
   public readonly count: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class LootItem extends LootPoolEntry {
   public readonly conditions: Array<LootItemCondition>;
   public readonly functions: Array<LootItemFunction>;
   public readonly name?: ItemType;
   private constructor();
}
export class LootItemCondition {
   private constructor();
}
export class LootItemFunction {
   public readonly conditions: Array<LootItemCondition>;
   private constructor();
}
export class LootPool {
   public readonly bonusRolls: common.NumberRange;
   public readonly conditions: Array<LootItemCondition>;
   public readonly entries: Array<LootPoolEntry>;
   public readonly rolls: common.NumberRange;
   public readonly tiers?: LootPoolTiers;
   private constructor();
}
export class LootPoolEntry {
   public readonly quality: number;
   public readonly subTable?: LootPoolEntry;
   public readonly weight: number;
   private constructor();
}
export class LootPoolTiers {
   public readonly bonusChance: number;
   public readonly bonusRolls: number;
   public readonly initialRange: number;
   private constructor();
}
export class LootTable {
   public readonly path: string;
   public readonly pools: Array<LootPool>;
   private constructor();
}
//@ts-ignore
export class LootTableEntry extends LootPoolEntry {
   public readonly lootTable: LootTable;
   private constructor();
}
export class LootTableManager {
   public generateLootFromBlock(block: Block, tool?: ItemStack): (Array<ItemStack> | undefined);
   public generateLootFromBlockPermutation(blockPermutation: BlockPermutation, tool?: ItemStack): (Array<ItemStack> | undefined);
   public generateLootFromBlockType(scriptBlockType: BlockType, tool?: ItemStack): (Array<ItemStack> | undefined);
   public generateLootFromEntity(entity: Entity, tool?: ItemStack): (Array<ItemStack> | undefined);
   public generateLootFromEntityType(entityType: EntityType, tool?: ItemStack): (Array<ItemStack> | undefined);
   public generateLootFromTable(lootTable: LootTable, tool?: ItemStack): (Array<ItemStack> | undefined);
   public getLootTable(path: string): (LootTable | undefined);
   private constructor();
}
//@ts-ignore
export class LootTableReference extends LootPoolEntry {
   public readonly path: string;
   private constructor();
}
//@ts-ignore
export class MatchToolCondition extends LootItemCondition {
   public readonly count: common.NumberRange;
   public readonly durability: common.NumberRange;
   public readonly enchantments: Array<EnchantInfo>;
   public readonly itemName: string;
   public readonly itemTagsAll: Array<string>;
   public readonly itemTagsAny: Array<string>;
   public readonly itemTagsNone: Array<string>;
   private constructor();
}
export class MessageReceiveAfterEvent {
   public readonly id: string;
   public readonly message: string;
   public readonly player: Player;
   private constructor();
}
export class MolangVariableMap {
   public constructor();
   public setColorRGB(variableName: string, color: RGB): void;
   public setColorRGBA(variableName: string, color: RGBA): void;
   public setFloat(variableName: string, number: number): void;
   public setSpeedAndDirection(variableName: string, speed: number, direction: Vector3): void;
   public setVector3(variableName: string, vector: Vector3): void;
}
export class ObstructionCallbackArgs {
   public readonly dimension: Dimension;
   public readonly entity: Entity;
   public readonly spawnType: EntitySpawnType;
   private constructor();
}
export class PackSettingChangeAfterEvent {
   public readonly settingName: string;
   public readonly settingValue: Array<string> | boolean | number | string;
   private constructor();
}
export class PackSettingChangeAfterEventSignal {
   public subscribe(callback: (arg0: PackSettingChangeAfterEvent)=>void): (arg0: PackSettingChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PackSettingChangeAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PassengerOfEntityCondition extends LootItemCondition {
   public readonly entityType: string;
   private constructor();
}
//@ts-ignore
export class PistonActivateAfterEvent extends BlockEvent {
   public readonly isExpanding: boolean;
   public readonly piston: BlockPistonComponent;
   private constructor();
}
export class PistonActivateAfterEventSignal {
   public subscribe(callback: (arg0: PistonActivateAfterEvent)=>void): (arg0: PistonActivateAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PistonActivateAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class Player extends Entity {
   public readonly camera: Camera;
   public readonly chatDisplayName: string;
   public chatMessagePrefix?: string;
   public chatNamePrefix?: string;
   public chatNameSuffix?: string;
   public readonly clientSystemInfo: ClientSystemInfo;
   public commandPermissionLevel: CommandPermissionLevel;
   public readonly fogSettings: FogSettings;
   public readonly graphicsMode: GraphicsMode;
   public readonly inputInfo: InputInfo;
   public readonly inputPermissions: PlayerInputPermissions;
   public readonly isEmoting: boolean;
   public readonly isFlying: boolean;
   public readonly isGliding: boolean;
   public readonly isJumping: boolean;
   public readonly level: number;
   public readonly locatorBar: LocatorBar;
   public readonly name: string;
   public readonly onScreenDisplay: ScreenDisplay;
   public readonly persistentId: string;
   public readonly playerPermissionLevel: PlayerPermissionLevel;
   public selectedSlotIndex: number;
   public readonly totalXpNeededForNextLevel: number;
   public readonly xpEarnedAtCurrentLevel: number;
   public addExperience(amount: number): number;
   public addLevels(amount: number): number;
   public clearPropertyOverridesForEntity(targetEntity: Entity | string): void;
   public eatItem(itemStack: ItemStack): void;
   public getAimAssist(): PlayerAimAssist;
   public getControlScheme(): ControlScheme;
   public getGameMode(): GameMode;
   public getItemCooldown(cooldownCategory: string): number;
   public getPing(): number;
   public getSpawnPoint(): (DimensionLocation | undefined);
   public getSplitScreenSlot(): (PlayerSplitScreenSlot | undefined);
   public getTotalXp(): number;
   public playMusic(trackId: SoundDefinition | string, musicOptions?: MusicOptions): (SoundInstance | undefined);
   public playSound(soundId: SoundDefinition | string, soundOptions?: PlayerSoundOptions): SoundInstance;
   public postClientMessage(id: string, value: string): void;
   public queueMusic(trackId: string, musicOptions?: MusicOptions): void;
   public removePropertyOverrideForEntity(targetEntity: Entity, identifier: string): void;
   public resetLevel(): void;
   public sendMessage(message: Array<RawMessage | string> | RawMessage | string): void;
   public setControlScheme(controlScheme?: ControlScheme): void;
   public setGameMode(gameMode?: GameMode): void;
   public setPropertyOverrideForEntity(targetEntity: Entity, identifier: string, value: boolean | number | string): void;
   public setSpawnPoint(spawnPoint?: DimensionLocation): void;
   public spawnParticle(effectName: string, location: Vector3, molangVariables?: MolangVariableMap): void;
   public startItemCooldown(cooldownCategory: string, tickDuration: number): void;
   public stopAllSounds(): void;
   public stopMusic(): void;
   public stopSound(soundId: string): void;
   private constructor();
}
export class PlayerAimAssist {
   public readonly settings?: PlayerAimAssistSettings;
   public set(settings?: PlayerAimAssistSettings): void;
   private constructor();
}
//@ts-ignore
export class PlayerBreakBlockAfterEvent extends BlockEvent {
   public readonly brokenBlockPermutation: BlockPermutation;
   public readonly itemStackAfterBreak?: ItemStack;
   public readonly itemStackBeforeBreak?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerBreakBlockAfterEventSignal {
   public subscribe(callback: (arg0: PlayerBreakBlockAfterEvent)=>void, options?: BlockEventOptions): (arg0: PlayerBreakBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerBreakBlockAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerBreakBlockBeforeEvent extends BlockEvent {
   public cancel: boolean;
   public itemStack?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerBreakBlockBeforeEventSignal {
   public subscribe(callback: (arg0: PlayerBreakBlockBeforeEvent)=>void, options?: BlockEventOptions): (arg0: PlayerBreakBlockBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerBreakBlockBeforeEvent)=>void): void;
   private constructor();
}
export class PlayerButtonInputAfterEvent {
   public readonly button: InputButton;
   public readonly newButtonState: ButtonState;
   public readonly player: Player;
   private constructor();
}
export class PlayerButtonInputAfterEventSignal {
   public subscribe(callback: (arg0: PlayerButtonInputAfterEvent)=>void, options?: InputEventOptions): (arg0: PlayerButtonInputAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerButtonInputAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerCancelBreakingBlockAfterEvent extends BlockEvent {
   public readonly blockPermutation: BlockPermutation;
   public readonly breakProgress: number;
   public readonly face: Direction;
   public readonly heldItemStack?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerCancelBreakingBlockAfterEventSignal {
   public subscribe(callback: (arg0: PlayerCancelBreakingBlockAfterEvent)=>void, options?: PlayerBreakingBlockEventOptions): (arg0: PlayerCancelBreakingBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerCancelBreakingBlockAfterEvent)=>void): void;
   private constructor();
}
export class PlayerCraftRecipeAfterEvent {
   public readonly block?: Block;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerCraftRecipeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerCraftRecipeAfterEvent)=>void, options?: PlayerCraftRecipeEventOptions): (arg0: PlayerCraftRecipeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerCraftRecipeAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerCursorInventoryComponent extends EntityComponent {
   public static readonly componentId = "minecraft:cursor_inventory";
   public readonly item?: ItemStack;
   public clear(): void;
   private constructor();
}
export class PlayerCursorItemGrabAfterEvent {
   public readonly item: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerCursorItemGrabAfterEventSignal {
   public subscribe(callback: (arg0: PlayerCursorItemGrabAfterEvent)=>void): (arg0: PlayerCursorItemGrabAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerCursorItemGrabAfterEvent)=>void): void;
   private constructor();
}
export class PlayerCursorItemReleaseAfterEvent {
   public readonly item: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerCursorItemReleaseAfterEventSignal {
   public subscribe(callback: (arg0: PlayerCursorItemReleaseAfterEvent)=>void): (arg0: PlayerCursorItemReleaseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerCursorItemReleaseAfterEvent)=>void): void;
   private constructor();
}
export class PlayerDimensionChangeAfterEvent {
   public readonly fromDimension: Dimension;
   public readonly fromLocation: Vector3;
   public readonly player: Player;
   public readonly source: PlayerDimensionChangeSource;
   public readonly toDimension: Dimension;
   public readonly toLocation: Vector3;
   private constructor();
}
export class PlayerDimensionChangeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerDimensionChangeAfterEvent)=>void): (arg0: PlayerDimensionChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerDimensionChangeAfterEvent)=>void): void;
   private constructor();
}
export class PlayerEmoteAfterEvent {
   public readonly personaPieceId: string;
   public readonly player: Player;
   private constructor();
}
export class PlayerEmoteAfterEventSignal {
   public subscribe(callback: (arg0: PlayerEmoteAfterEvent)=>void): (arg0: PlayerEmoteAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerEmoteAfterEvent)=>void): void;
   private constructor();
}
export class PlayerGameModeChangeAfterEvent {
   public readonly fromGameMode: GameMode;
   public readonly player: Player;
   public readonly toGameMode: GameMode;
   private constructor();
}
export class PlayerGameModeChangeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerGameModeChangeAfterEvent)=>void): (arg0: PlayerGameModeChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerGameModeChangeAfterEvent)=>void): void;
   private constructor();
}
export class PlayerGameModeChangeBeforeEvent {
   public cancel: boolean;
   public readonly fromGameMode: GameMode;
   public readonly player: Player;
   public toGameMode: GameMode;
   private constructor();
}
export class PlayerGameModeChangeBeforeEventSignal {
   public subscribe(callback: (arg0: PlayerGameModeChangeBeforeEvent)=>void): (arg0: PlayerGameModeChangeBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerGameModeChangeBeforeEvent)=>void): void;
   private constructor();
}
export class PlayerHotbarSelectedSlotChangeAfterEvent {
   public readonly itemStack?: ItemStack;
   public readonly newSlotSelected: number;
   public readonly player: Player;
   public readonly previousSlotSelected: number;
   private constructor();
}
export class PlayerHotbarSelectedSlotChangeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerHotbarSelectedSlotChangeAfterEvent)=>void, options?: HotbarEventOptions): (arg0: PlayerHotbarSelectedSlotChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerHotbarSelectedSlotChangeAfterEvent)=>void): void;
   private constructor();
}
export class PlayerInputModeChangeAfterEvent {
   public readonly newInputModeUsed: InputMode;
   public readonly player: Player;
   public readonly previousInputModeUsed: InputMode;
   private constructor();
}
export class PlayerInputModeChangeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerInputModeChangeAfterEvent)=>void): (arg0: PlayerInputModeChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInputModeChangeAfterEvent)=>void): void;
   private constructor();
}
export class PlayerInputPermissionCategoryChangeAfterEvent {
   public readonly category: InputPermissionCategory;
   public readonly enabled: boolean;
   public readonly player: Player;
   private constructor();
}
export class PlayerInputPermissionCategoryChangeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerInputPermissionCategoryChangeAfterEvent)=>void): (arg0: PlayerInputPermissionCategoryChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInputPermissionCategoryChangeAfterEvent)=>void): void;
   private constructor();
}
export class PlayerInputPermissions {
   public isPermissionCategoryEnabled(permissionCategory: InputPermissionCategory): boolean;
   public setPermissionCategory(permissionCategory: InputPermissionCategory, isEnabled: boolean): void;
   private constructor();
}
export class PlayerInteractWithBlockAfterEvent {
   public readonly beforeItemStack?: ItemStack;
   public readonly block: Block;
   public readonly blockFace: Direction;
   public readonly faceLocation: Vector3;
   public readonly handSlot: HandSlot;
   public readonly isFirstEvent: boolean;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerInteractWithBlockAfterEventSignal {
   public subscribe(callback: (arg0: PlayerInteractWithBlockAfterEvent)=>void): (arg0: PlayerInteractWithBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInteractWithBlockAfterEvent)=>void): void;
   private constructor();
}
export class PlayerInteractWithBlockBeforeEvent {
   public readonly block: Block;
   public readonly blockFace: Direction;
   public cancel: boolean;
   public readonly faceLocation: Vector3;
   public readonly handSlot: HandSlot;
   public readonly isFirstEvent: boolean;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerInteractWithBlockBeforeEventSignal {
   public subscribe(callback: (arg0: PlayerInteractWithBlockBeforeEvent)=>void): (arg0: PlayerInteractWithBlockBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInteractWithBlockBeforeEvent)=>void): void;
   private constructor();
}
export class PlayerInteractWithEntityAfterEvent {
   public readonly beforeItemStack?: ItemStack;
   public readonly handSlot: HandSlot;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   public readonly target: Entity;
   private constructor();
}
export class PlayerInteractWithEntityAfterEventSignal {
   public subscribe(callback: (arg0: PlayerInteractWithEntityAfterEvent)=>void): (arg0: PlayerInteractWithEntityAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInteractWithEntityAfterEvent)=>void): void;
   private constructor();
}
export class PlayerInteractWithEntityBeforeEvent {
   public cancel: boolean;
   public readonly handSlot: HandSlot;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   public readonly target: Entity;
   private constructor();
}
export class PlayerInteractWithEntityBeforeEventSignal {
   public subscribe(callback: (arg0: PlayerInteractWithEntityBeforeEvent)=>void): (arg0: PlayerInteractWithEntityBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInteractWithEntityBeforeEvent)=>void): void;
   private constructor();
}
export class PlayerInventoryItemChangeAfterEvent {
   public readonly beforeItemStack?: ItemStack;
   public readonly inventoryType: PlayerInventoryType;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   public readonly slot: number;
   private constructor();
}
export class PlayerInventoryItemChangeAfterEventSignal {
   public subscribe(callback: (arg0: PlayerInventoryItemChangeAfterEvent)=>void, options?: InventoryItemEventOptions): (arg0: PlayerInventoryItemChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerInventoryItemChangeAfterEvent)=>void): void;
   private constructor();
}
export class PlayerJoinAfterEvent {
   public readonly playerId: string;
   public readonly playerName: string;
   private constructor();
}
export class PlayerJoinAfterEventSignal {
   public subscribe(callback: (arg0: PlayerJoinAfterEvent)=>void): (arg0: PlayerJoinAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerJoinAfterEvent)=>void): void;
   private constructor();
}
export class PlayerLeaveAfterEvent {
   public readonly playerId: string;
   public readonly playerName: string;
   private constructor();
}
export class PlayerLeaveAfterEventSignal {
   public subscribe(callback: (arg0: PlayerLeaveAfterEvent)=>void): (arg0: PlayerLeaveAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerLeaveAfterEvent)=>void): void;
   private constructor();
}
export class PlayerLeaveBeforeEvent {
   public readonly player: Player;
   private constructor();
}
export class PlayerLeaveBeforeEventSignal {
   public subscribe(callback: (arg0: PlayerLeaveBeforeEvent)=>void): (arg0: PlayerLeaveBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerLeaveBeforeEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerPlaceBlockAfterEvent extends BlockEvent {
   public readonly handSlot: HandSlot;
   public readonly player: Player;
   private constructor();
}
export class PlayerPlaceBlockAfterEventSignal {
   public subscribe(callback: (arg0: PlayerPlaceBlockAfterEvent)=>void, options?: BlockEventOptions): (arg0: PlayerPlaceBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerPlaceBlockAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerPlaceBlockBeforeEvent extends BlockEvent {
   public cancel: boolean;
   public readonly face: Direction;
   public readonly faceLocation: Vector3;
   public readonly handSlot: HandSlot;
   public readonly permutationToPlace: BlockPermutation;
   public readonly player: Player;
   private constructor();
}
export class PlayerPlaceBlockBeforeEventSignal {
   public subscribe(callback: (arg0: PlayerPlaceBlockBeforeEvent)=>void, options?: BlockEventOptions): (arg0: PlayerPlaceBlockBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerPlaceBlockBeforeEvent)=>void): void;
   private constructor();
}
export class PlayerSpawnAfterEvent {
   public initialSpawn: boolean;
   public player: Player;
   private constructor();
}
export class PlayerSpawnAfterEventSignal {
   public subscribe(callback: (arg0: PlayerSpawnAfterEvent)=>void): (arg0: PlayerSpawnAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerSpawnAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerStartBreakingBlockAfterEvent extends BlockEvent {
   public readonly blockPermutation: BlockPermutation;
   public readonly face: Direction;
   public readonly heldItemStack?: ItemStack;
   public readonly player: Player;
   private constructor();
}
export class PlayerStartBreakingBlockAfterEventSignal {
   public subscribe(callback: (arg0: PlayerStartBreakingBlockAfterEvent)=>void, options?: PlayerBreakingBlockEventOptions): (arg0: PlayerStartBreakingBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerStartBreakingBlockAfterEvent)=>void): void;
   private constructor();
}
export class PlayerSwingStartAfterEvent {
   public readonly handSlot: HandSlot;
   public readonly heldItemStack?: ItemStack;
   public readonly player: Player;
   public readonly swingSource: EntitySwingSource;
   private constructor();
}
export class PlayerSwingStartAfterEventSignal {
   public subscribe(callback: (arg0: PlayerSwingStartAfterEvent)=>void, options?: PlayerSwingEventOptions): (arg0: PlayerSwingStartAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerSwingStartAfterEvent)=>void): void;
   private constructor();
}
export class PlayerUseNameTagAfterEvent {
   public entityNamed: Entity;
   public newName: string;
   public player: Player;
   public previousName?: string;
   private constructor();
}
export class PlayerUseNameTagAfterEventSignal {
   public subscribe(callback: (arg0: PlayerUseNameTagAfterEvent)=>void): (arg0: PlayerUseNameTagAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PlayerUseNameTagAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PlayerWaypoint extends EntityWaypoint {
   public readonly playerRules: PlayerVisibilityRules;
   public constructor(player: Player, textureSelector: WaypointTextureSelector, playerRules: PlayerVisibilityRules, color?: RGB);
}
export class PoiBlockInstance {
   public readonly position: Vector3;
   public readonly tickets: number;
   public readonly type: PoiBlockType;
   private constructor();
}
export class PoiBlockManager {
   public addTemporary(position: Vector3, poi: PoiBlockType | string | number): void;
   public at(position: Vector3): (PoiBlockType | undefined);
   public exists(position: Vector3, filter: (arg0: PoiBlockType)=>boolean | PoiNameFilter | PoiTagFilter): boolean;
   public getInRange(filter: (arg0: PoiBlockType)=>boolean | PoiNameFilter | PoiTagFilter, center: Vector3, blockRadius: number, occupancyFilter?: PoiBlockOccupancyFilter): Array<PoiBlockInstance>;
   public getInRangeSorted(filter: (arg0: PoiBlockType)=>boolean | PoiNameFilter | PoiTagFilter, center: Vector3, blockRadius: number, occupancyFilter?: PoiBlockOccupancyFilter): Array<PoiDistancePair>;
   public getInSquare(filter: (arg0: PoiBlockType)=>boolean | PoiNameFilter | PoiTagFilter, center: Vector3, blockRadius: number, occupancyFilter?: PoiBlockOccupancyFilter): Array<PoiBlockInstance>;
   public release(center: Vector3): boolean;
   public take(filter: (arg0: PoiBlockType)=>boolean | PoiNameFilter | PoiTagFilter, center: Vector3, blockRadius: number): (Vector3 | undefined);
   private constructor();
}
export class PoiBlockType {
   public readonly id: number;
   public readonly name: string;
   public readonly tickets: number;
   public readonly usableRange: number;
   public equals(other: PoiBlockType): boolean;
   public hasTag(tag: string): boolean;
   private constructor();
}
export class PoiManager {
   public readonly blocks: PoiBlockManager;
   private constructor();
}
export class PortalActivateAfterEvent {
   public readonly dimension: Dimension;
   public readonly location: Vector3;
   public readonly player?: Player;
   public readonly portalType: PortalType;
   private constructor();
}
export class PortalActivateAfterEventSignal {
   public subscribe(callback: (arg0: PortalActivateAfterEvent)=>void): (arg0: PortalActivateAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PortalActivateAfterEvent)=>void): void;
   private constructor();
}
export class PotionDeliveryType {
   public readonly id: string;
   private constructor();
}
export class PotionEffectType {
   public readonly durationTicks?: number;
   public readonly id: string;
   private constructor();
}
export class Potions {
   public static getAllDeliveryTypes(): Array<PotionDeliveryType>;
   public static getAllEffectTypes(): Array<PotionEffectType>;
   public static getDeliveryType(potionDeliveryId: string): (PotionDeliveryType | undefined);
   public static getEffectType(potionEffectId: string): (PotionEffectType | undefined);
   public static resolve(potionEffectType: PotionEffectType | string, potionDeliveryType: PotionDeliveryType | string): ItemStack;
   private constructor();
}
//@ts-ignore
export class PressurePlatePopAfterEvent extends BlockEvent {
   public readonly previousRedstonePower: number;
   public readonly redstonePower: number;
   private constructor();
}
export class PressurePlatePopAfterEventSignal {
   public subscribe(callback: (arg0: PressurePlatePopAfterEvent)=>void): (arg0: PressurePlatePopAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PressurePlatePopAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class PressurePlatePushAfterEvent extends BlockEvent {
   public readonly previousRedstonePower: number;
   public readonly redstonePower: number;
   public readonly source: Entity;
   private constructor();
}
export class PressurePlatePushAfterEventSignal {
   public subscribe(callback: (arg0: PressurePlatePushAfterEvent)=>void): (arg0: PressurePlatePushAfterEvent)=>void;
   public unsubscribe(callback: (arg0: PressurePlatePushAfterEvent)=>void): void;
   private constructor();
}
export class PrimitiveShape {
   public attachedTo?: Entity;
   public color: RGBA;
   public defaultVisibleToAll: boolean;
   public readonly dimension: Dimension;
   public readonly hasDuration: boolean;
   public hiddenFrom: Array<Player>;
   public readonly location: Vector3;
   public maximumRenderDistance?: number;
   public rotation: Vector3;
   public scale: number;
   public timeLeft?: number;
   public readonly totalTimeLeft?: number;
   public visibleTo: Array<Player>;
   public remove(): void;
   public setLocation(location: DimensionLocation | Vector3): void;
   private constructor();
}
export class PrimitiveShapesManager {
   public readonly maxShapes: number;
   public addText(text: TextPrimitive, dimension?: Dimension): void;
   public getShapes(options?: PrimitiveShapeQueryOptions): Array<PrimitiveShape>;
   public removeAll(): void;
   public removeText(text: TextPrimitive): void;
   private constructor();
}
export class ProjectileHitBlockAfterEvent {
   public readonly dimension: Dimension;
   public readonly hitVector: Vector3;
   public readonly location: Vector3;
   public readonly projectile: Entity;
   public readonly source?: Entity;
   public getBlockHit(): BlockHitInformation;
   private constructor();
}
export class ProjectileHitBlockAfterEventSignal {
   public subscribe(callback: (arg0: ProjectileHitBlockAfterEvent)=>void): (arg0: ProjectileHitBlockAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ProjectileHitBlockAfterEvent)=>void): void;
   private constructor();
}
export class ProjectileHitEntityAfterEvent {
   public readonly dimension: Dimension;
   public readonly hitVector: Vector3;
   public readonly location: Vector3;
   public readonly projectile: Entity;
   public readonly source?: Entity;
   public getEntityHit(): EntityHitInformation;
   private constructor();
}
export class ProjectileHitEntityAfterEventSignal {
   public subscribe(callback: (arg0: ProjectileHitEntityAfterEvent)=>void): (arg0: ProjectileHitEntityAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ProjectileHitEntityAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class RandomAuxValueFunction extends LootItemFunction {
   public readonly values: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class RandomBlockStateFunction extends LootItemFunction {
   public readonly blockState: string;
   public readonly values: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class RandomChanceCondition extends LootItemCondition {
   public readonly chance: number;
   private constructor();
}
//@ts-ignore
export class RandomChanceWithLootingCondition extends LootItemCondition {
   public readonly chance: number;
   public readonly lootingMultiplier: number;
   private constructor();
}
//@ts-ignore
export class RandomDifficultyChanceCondition extends LootItemCondition {
   public readonly chances: Array<number>;
   private constructor();
}
//@ts-ignore
export class RandomDyeFunction extends LootItemFunction {
   private constructor();
}
//@ts-ignore
export class RandomRegionalDifficultyChanceCondition extends LootItemCondition {
   public readonly maxChance: number;
   private constructor();
}
export class RecipeCraftingContext {
   public readonly inputSlotCount: number;
   public readonly isValid: boolean;
   public readonly validRecipes: Array<string>;
   public getInputItem(slot: number): (ItemStack | undefined);
   public getOutputItem(): (ItemStack | undefined);
   public setInputItem(slot: number, item?: ItemStack): void;
   public setSelectedRecipe(recipeId: string): void;
   private constructor();
}
export class Scoreboard {
   public addObjective(objectiveId: string, displayName?: string): ScoreboardObjective;
   public clearObjectiveAtDisplaySlot(displaySlotId: DisplaySlotId): (ScoreboardObjective | undefined);
   public getObjective(objectiveId: string): (ScoreboardObjective | undefined);
   public getObjectiveAtDisplaySlot(displaySlotId: DisplaySlotId): (ScoreboardObjectiveDisplayOptions | undefined);
   public getObjectives(): Array<ScoreboardObjective>;
   public getParticipants(): Array<ScoreboardIdentity>;
   public removeObjective(objectiveId: ScoreboardObjective | string): boolean;
   public setObjectiveAtDisplaySlot(displaySlotId: DisplaySlotId, objectiveDisplaySetting: ScoreboardObjectiveDisplayOptions): (ScoreboardObjective | undefined);
   private constructor();
}
export class ScoreboardIdentity {
   public readonly displayName: string;
   public readonly id: number;
   public readonly isValid: boolean;
   public readonly type: ScoreboardIdentityType;
   public getEntity(): (Entity | undefined);
   private constructor();
}
export class ScoreboardObjective {
   public readonly displayName: string;
   public readonly id: string;
   public readonly isValid: boolean;
   public addScore(participant: Entity | ScoreboardIdentity | string, scoreToAdd: number): number;
   public getParticipants(): Array<ScoreboardIdentity>;
   public getScore(participant: Entity | ScoreboardIdentity | string): (number | undefined);
   public getScores(): Array<ScoreboardScoreInfo>;
   public hasParticipant(participant: Entity | ScoreboardIdentity | string): boolean;
   public removeParticipant(participant: Entity | ScoreboardIdentity | string): boolean;
   public setScore(participant: Entity | ScoreboardIdentity | string, score: number): void;
   private constructor();
}
export class ScoreboardScoreInfo {
   public readonly participant: ScoreboardIdentity;
   public readonly score: number;
   private constructor();
}
export class ScreenDisplay {
   public readonly isValid: boolean;
   public getHiddenHudElements(): Array<HudElement>;
   public hideAllExcept(hudElements?: Array<HudElement>): void;
   public isForcedHidden(hudElement: HudElement): boolean;
   public resetHudElementsVisibility(): void;
   public setActionBar(text: Array<RawMessage | string> | RawMessage | string): void;
   public setHudVisibility(visible: HudVisibility, hudElements?: Array<HudElement>): void;
   public setTitle(title: Array<RawMessage | string> | RawMessage | string, options?: TitleDisplayOptions): void;
   public updateSubtitle(subtitle: Array<RawMessage | string> | RawMessage | string): void;
   private constructor();
}
export class ScriptEventCommandMessageAfterEvent {
   public readonly id: string;
   public readonly initiator?: Entity;
   public readonly message: string;
   public readonly sourceBlock?: Block;
   public readonly sourceEntity?: Entity;
   public readonly sourceType: ScriptEventSource;
   private constructor();
}
export class ScriptEventCommandMessageAfterEventSignal {
   public subscribe(callback: (arg0: ScriptEventCommandMessageAfterEvent)=>void, options?: ScriptEventMessageFilterOptions): (arg0: ScriptEventCommandMessageAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ScriptEventCommandMessageAfterEvent)=>void): void;
   private constructor();
}
export class Seat {
   public readonly lockRiderRotation: number;
   public readonly maxRiderCount: number;
   public readonly minRiderCount: number;
   public readonly position: Vector3;
   public readonly seatRotation: number;
   private constructor();
}
export class ServerMessageAfterEventSignal {
   public subscribe(callback: (arg0: MessageReceiveAfterEvent)=>void): (arg0: MessageReceiveAfterEvent)=>void;
   public unsubscribe(callback: (arg0: MessageReceiveAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class SetArmorTrimFunction extends LootItemFunction {
   public readonly material: string;
   public readonly pattern: string;
   private constructor();
}
//@ts-ignore
export class SetBannerDetailsFunction extends LootItemFunction {
   public readonly baseColor: string;
   public readonly patterns: Array<BannerPattern>;
   public readonly type: number;
   private constructor();
}
//@ts-ignore
export class SetBookContentsFunction extends LootItemFunction {
   public readonly author: string;
   public readonly pages: Array<string>;
   public readonly title: string;
   private constructor();
}
//@ts-ignore
export class SetDataFromColorIndexFunction extends LootItemFunction {
   private constructor();
}
//@ts-ignore
export class SetItemCountFunction extends LootItemFunction {
   public readonly count: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class SetItemDamageFunction extends LootItemFunction {
   public readonly damage: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class SetItemDataFunction extends LootItemFunction {
   public readonly data: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class SetItemLoreFunction extends LootItemFunction {
   public readonly lore: Array<string>;
   private constructor();
}
//@ts-ignore
export class SetItemNameFunction extends LootItemFunction {
   public readonly name: string;
   private constructor();
}
//@ts-ignore
export class SetOminousBottleFunction extends LootItemFunction {
   public readonly amplifier: common.NumberRange;
   private constructor();
}
//@ts-ignore
export class SetPotionFunction extends LootItemFunction {
   public readonly id: string;
   private constructor();
}
//@ts-ignore
export class SetSpawnEggFunction extends LootItemFunction {
   public readonly id: string;
   private constructor();
}
//@ts-ignore
export class SetStewEffectFunction extends LootItemFunction {
   public readonly effects: Array<number>;
   private constructor();
}
export class ShutdownBeforeEventSignal {
   public subscribe(callback: (arg0: ShutdownEvent)=>void): (arg0: ShutdownEvent)=>void;
   public unsubscribe(callback: (arg0: ShutdownEvent)=>void): void;
   private constructor();
}
export class ShutdownEvent {
   private constructor();
}
//@ts-ignore
export class SmeltItemFunction extends LootItemFunction {
   private constructor();
}
export class SoundCompletedAfterEvent {
   public readonly soundInstanceId: string;
   private constructor();
}
export class SoundCompletedAfterEventSignal {
   public subscribe(callback: (arg0: SoundCompletedAfterEvent)=>void): (arg0: SoundCompletedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: SoundCompletedAfterEvent)=>void): void;
   private constructor();
}
export class SoundDefinition {
   public readonly durationInfo?: SoundDefinitionDurationInfo;
   public readonly musicInfo?: SoundDefinitionMusicInfo;
   public readonly soundEventId: string;
   public readonly tags?: Record<string,Array<string>>;
   private constructor();
}
export class SoundDefinitionRegistry {
   public getDefinitions(filter?: SoundDefinitionFilter): Array<SoundDefinition>;
   private constructor();
}
export class SoundDurationInfo {
   public readonly duration: number;
   public readonly isActive: boolean;
   public getPlaybackPosition(): number;
   private constructor();
}
export class SoundInstance {
   public readonly attachedEntity?: Entity;
   public readonly durationInfo?: SoundDurationInfo;
   public readonly id: string;
   public readonly recipient?: Player;
   public readonly soundEventId: string;
   public fade(duration: number, targetVolume: number): void;
   public pause(): void;
   public resume(): void;
   public seekTo(seconds: number): void;
   public setPitch(pitch: number): void;
   public setVolume(volume: number): void;
   public stop(): void;
   private constructor();
}
export class SpawnRulesRegistry {
   public registerEntitySpawnCallback(id: string, callback: (arg0: EntitySpawnCallbackArgs)=>boolean): void;
   public registerObstructionCallback(id: string, callback: (arg0: ObstructionCallbackArgs)=>boolean): void;
   private constructor();
}
//@ts-ignore
export class SpecificEnchantFunction extends LootItemFunction {
   public readonly enchantments: Array<EnchantInfo>;
   private constructor();
}
export class StartupBeforeEventSignal {
   public subscribe(callback: (arg0: StartupEvent)=>void): (arg0: StartupEvent)=>void;
   public unsubscribe(callback: (arg0: StartupEvent)=>void): void;
   private constructor();
}
export class StartupEvent {
   public readonly blockComponentRegistry: BlockComponentRegistry;
   public readonly customCommandRegistry: CustomCommandRegistry;
   public readonly dimensionRegistry: DimensionRegistry;
   public readonly itemComponentRegistry: ItemComponentRegistry;
   public readonly worldClockRegistry: WorldClockRegistry;
   public getSpawnRulesRegistry(): SpawnRulesRegistry;
   private constructor();
}
//@ts-ignore
export class Structure extends ISerializable {
   public readonly id: string;
   public readonly isValid: boolean;
   public readonly size: Vector3;
   public getBlockPermutation(location: Vector3): (BlockPermutation | undefined);
   public getIsWaterlogged(location: Vector3): boolean;
   public saveAs(identifier: string, saveMode?: StructureSaveMode): Structure;
   public saveToWorld(): void;
   public setBlockPermutation(location: Vector3, blockPermutation?: BlockPermutation, waterlogged?: boolean): void;
   private constructor();
}
export class StructureManager {
   public createEmpty(identifier: string, size: Vector3, saveMode?: StructureSaveMode): Structure;
   public createFromWorld(identifier: string, dimension: Dimension, from: Vector3, to: Vector3, options?: StructureCreateOptions): Structure;
   public delete(structure: string | Structure): boolean;
   public get(identifier: string): (Structure | undefined);
   public getPackStructureIds(): Array<string>;
   public getWorldStructureIds(): Array<string>;
   public place(structure: string | Structure, dimension: Dimension, location: Vector3, options?: StructurePlaceOptions): void;
   public placeJigsaw(pool: string, targetJigsaw: string, maxDepth: number, dimension: Dimension, location: Vector3, options?: JigsawPlaceOptions): BlockBoundingBox;
   public placeJigsawStructure(identifier: string, dimension: Dimension, location: Vector3, options?: JigsawStructurePlaceOptions): BlockBoundingBox;
   private constructor();
}
export class System {
   public readonly afterEvents: SystemAfterEvents;
   public readonly beforeEvents: SystemBeforeEvents;
   public readonly currentTick: number;
   public readonly isEditorWorld: boolean;
   public readonly serverSystemInfo: SystemInfo;
   public clearJob(jobId: number): void;
   public clearRun(runId: number): void;
   public run(callback: ()=>void): number;
   public runInterval(callback: ()=>void, tickInterval?: number): number;
   public runJob(generator: Generator<undefined>): number;
   public runTimeout(callback: ()=>void, tickDelay?: number): number;
   public sendScriptEvent(id: string, message: string): void;
   public waitTicks(ticks: number): Promise<void>;
   private constructor();
}
export class SystemAfterEvents {
   public readonly scriptEventReceive: ScriptEventCommandMessageAfterEventSignal;
   private constructor();
}
export class SystemBeforeEvents {
   public readonly shutdown: ShutdownBeforeEventSignal;
   public readonly startup: StartupBeforeEventSignal;
   public readonly watchdogTerminate: WatchdogTerminateBeforeEventSignal;
   private constructor();
}
export class SystemInfo {
   public readonly memoryTier: MemoryTier;
   private constructor();
}
//@ts-ignore
export class TargetBlockHitAfterEvent extends BlockEvent {
   public readonly hitVector: Vector3;
   public readonly previousRedstonePower: number;
   public readonly redstonePower: number;
   public readonly source: Entity;
   private constructor();
}
export class TargetBlockHitAfterEventSignal {
   public subscribe(callback: (arg0: TargetBlockHitAfterEvent)=>void): (arg0: TargetBlockHitAfterEvent)=>void;
   public unsubscribe(callback: (arg0: TargetBlockHitAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class TextPrimitive extends PrimitiveShape {
   public backfaceVisible: boolean;
   public backgroundColorOverride?: RGBA;
   public depthTest: boolean;
   public lineGapHeight: number;
   public readonly text: RawMessage | string;
   public textBackfaceVisible: boolean;
   public useRotation: boolean;
   public constructor(location: DimensionLocation | Vector3, text: RawMessage | string);
   public setText(text: RawMessage | string): void;
}
export class TickingAreaManager {
   public readonly chunkCount: number;
   public readonly maxChunkCount: number;
   public createTickingArea(identifier: string, options: TickingAreaOptions): Promise<void>;
   public getAllTickingAreas(): Array<TickingArea>;
   public getTickingArea(identifier: string | TickingArea): (TickingArea | undefined);
   public hasCapacity(options: TickingAreaOptions): boolean;
   public hasTickingArea(identifier: string): boolean;
   public removeAllTickingAreas(): void;
   public removeTickingArea(identifier: string | TickingArea): void;
   private constructor();
}
export class TimeMarker {
   public readonly name: string;
   public readonly period?: number;
   public readonly time: number;
   private constructor();
}
export class Trigger {
   public eventName: string;
   public constructor(eventName: string);
}
//@ts-ignore
export class TripWireTripAfterEvent extends BlockEvent {
   public readonly isPowered: boolean;
   public readonly sources: Array<Entity>;
   private constructor();
}
export class TripWireTripAfterEventSignal {
   public subscribe(callback: (arg0: TripWireTripAfterEvent)=>void): (arg0: TripWireTripAfterEvent)=>void;
   public unsubscribe(callback: (arg0: TripWireTripAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class VirtualContainer extends Container {
   public readonly title: string;
   public close(player?: Player): number;
   public getViewers(): Array<Player>;
   public open(player: Player): void;
   private constructor();
}
export class VirtualContainerCloseAfterEvent {
   public readonly container: VirtualContainer;
   public readonly items: Array<ItemStack | undefined>;
   public readonly player: Player;
   public readonly reason: VirtualContainerCloseReason;
   private constructor();
}
export class VirtualContainerCloseAfterEventSignal {
   public subscribe(callback: (arg0: VirtualContainerCloseAfterEvent)=>void, options?: VirtualContainerEventOptions): (arg0: VirtualContainerCloseAfterEvent)=>void;
   public unsubscribe(callback: (arg0: VirtualContainerCloseAfterEvent)=>void): void;
   private constructor();
}
export class VirtualContainerItemChangeAfterEvent {
   public readonly beforeItemStack?: ItemStack;
   public readonly container: VirtualContainer;
   public readonly itemStack?: ItemStack;
   public readonly player: Player;
   public readonly slot: number;
   private constructor();
}
export class VirtualContainerItemChangeAfterEventSignal {
   public subscribe(callback: (arg0: VirtualContainerItemChangeAfterEvent)=>void, options?: VirtualContainerEventOptions): (arg0: VirtualContainerItemChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: VirtualContainerItemChangeAfterEvent)=>void): void;
   private constructor();
}
export class VirtualContainerManager {
   public create(options: VirtualContainerOptions): VirtualContainer;
   private constructor();
}
export class WatchdogTerminateBeforeEvent {
   public cancel: boolean;
   public readonly terminateReason: WatchdogTerminateReason;
   private constructor();
}
export class WatchdogTerminateBeforeEventSignal {
   public subscribe(callback: (arg0: WatchdogTerminateBeforeEvent)=>void): (arg0: WatchdogTerminateBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: WatchdogTerminateBeforeEvent)=>void): void;
   private constructor();
}
export class Waypoint {
   public color?: RGB;
   public isEnabled: boolean;
   public readonly isValid: boolean;
   public textureSelector: WaypointTextureSelector;
   public getDimensionLocation(): DimensionLocation;
   public remove(): void;
   private constructor();
}
export class WeatherChangeAfterEvent {
   public readonly dimension: string;
   public readonly newWeather: WeatherType;
   public readonly previousWeather: WeatherType;
   private constructor();
}
export class WeatherChangeAfterEventSignal {
   public subscribe(callback: (arg0: WeatherChangeAfterEvent)=>void): (arg0: WeatherChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: WeatherChangeAfterEvent)=>void): void;
   private constructor();
}
export class WeatherChangeBeforeEvent {
   public cancel: boolean;
   public duration: number;
   public newWeather: WeatherType;
   public readonly previousWeather: WeatherType;
   private constructor();
}
export class WeatherChangeBeforeEventSignal {
   public subscribe(callback: (arg0: WeatherChangeBeforeEvent)=>void): (arg0: WeatherChangeBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: WeatherChangeBeforeEvent)=>void): void;
   private constructor();
}
export class World {
   public readonly afterEvents: WorldAfterEvents;
   public allowCheats: boolean;
   public readonly beforeEvents: WorldBeforeEvents;
   public readonly gameRules: GameRules;
   public readonly isHardcore: boolean;
   public readonly primitiveShapesManager: PrimitiveShapesManager;
   public readonly scoreboard: Scoreboard;
   public readonly seed: string;
   public readonly soundDefinitionRegistry: SoundDefinitionRegistry;
   public readonly structureManager: StructureManager;
   public readonly tickingAreaManager: TickingAreaManager;
   public readonly virtualContainerManager: VirtualContainerManager;
   public broadcastClientMessage(id: string, value: string): void;
   public clearDynamicProperties(): void;
   public getAbsoluteTime(): number;
   public getAimAssist(): AimAssistRegistry;
   public getAllPlayers(): Array<Player>;
   public getClock(name: string): WorldClock;
   public getDay(): number;
   public getDefaultSpawnLocation(): Vector3;
   public getDifficulty(): Difficulty;
   public getDimension(dimensionId: string): Dimension;
   public getDynamicProperty(identifier: string): (boolean | number | number | string | Vector3 | undefined);
   public getDynamicPropertyIds(): Array<string>;
   public getDynamicPropertyTotalByteCount(): number;
   public getEntity(id: string): (Entity | undefined);
   public getLootTableManager(): LootTableManager;
   public getMoonPhase(): MoonPhase;
   public getPackSettings(): Record<string,Array<string> | boolean | number | string>;
   public getPlayers(options?: EntityQueryOptions): Array<Player>;
   public getTimeOfDay(): number;
   public playMusic(trackId: SoundDefinition | string, musicOptions?: MusicOptions): (SoundInstance | undefined);
   public postAppMessage(id: string, value: string): void;
   public queueMusic(trackId: string, musicOptions?: MusicOptions): void;
   public sendMessage(message: Array<RawMessage | string> | RawMessage | string): void;
   public setAbsoluteTime(absoluteTime: number): void;
   public setDefaultSpawnLocation(spawnLocation: Vector3): void;
   public setDifficulty(difficulty: Difficulty): void;
   public setDynamicProperties(values: Record<string,boolean | number | number | string | Vector3 | undefined>): void;
   public setDynamicProperty(identifier: string, value?: boolean | number | number | string | Vector3): void;
   public setTimeOfDay(timeOfDay: number | TimeOfDay): void;
   public stopMusic(): void;
   private constructor();
}
export class WorldAfterEvents {
   public readonly blockContainerClosed: BlockContainerClosedAfterEventSignal;
   public readonly blockContainerOpened: BlockContainerOpenedAfterEventSignal;
   public readonly blockExplode: BlockExplodeAfterEventSignal;
   public readonly buttonPush: ButtonPushAfterEventSignal;
   public readonly chatSend: ChatSendAfterEventSignal;
   public readonly chunkLoad: ChunkLoadAfterEventSignal;
   public readonly chunkUnload: ChunkUnloadAfterEventSignal;
   public readonly dataDrivenEntityTrigger: DataDrivenEntityTriggerAfterEventSignal;
   public readonly effectAdd: EffectAddAfterEventSignal;
   public readonly entityContainerClosed: EntityContainerClosedAfterEventSignal;
   public readonly entityContainerOpened: EntityContainerOpenedAfterEventSignal;
   public readonly entityDie: EntityDieAfterEventSignal;
   public readonly entityHeal: EntityHealAfterEventSignal;
   public readonly entityHealthChanged: EntityHealthChangedAfterEventSignal;
   public readonly entityHitBlock: EntityHitBlockAfterEventSignal;
   public readonly entityHitEntity: EntityHitEntityAfterEventSignal;
   public readonly entityHurt: EntityHurtAfterEventSignal;
   public readonly entityItemDrop: EntityItemDropAfterEventSignal;
   public readonly entityItemPickup: EntityItemPickupAfterEventSignal;
   public readonly entityLoad: EntityLoadAfterEventSignal;
   public readonly entityRemove: EntityRemoveAfterEventSignal;
   public readonly entitySpawn: EntitySpawnAfterEventSignal;
   public readonly entityStartSneaking: EntityStartSneakingAfterEventSignal;
   public readonly entityStopSneaking: EntityStopSneakingAfterEventSignal;
   public readonly entityTamed: EntityTamedAfterEventSignal;
   public readonly entityUpgrade: EntityUpgradeAfterEventSignal;
   public readonly explosion: ExplosionAfterEventSignal;
   public readonly gameRuleChange: GameRuleChangeAfterEventSignal;
   public readonly itemCompleteUse: ItemCompleteUseAfterEventSignal;
   public readonly itemReleaseUse: ItemReleaseUseAfterEventSignal;
   public readonly itemStartUse: ItemStartUseAfterEventSignal;
   public readonly itemStartUseOn: ItemStartUseOnAfterEventSignal;
   public readonly itemStopUse: ItemStopUseAfterEventSignal;
   public readonly itemStopUseOn: ItemStopUseOnAfterEventSignal;
   public readonly itemUse: ItemUseAfterEventSignal;
   public readonly leverAction: LeverActionAfterEventSignal;
   public readonly messageReceive: ServerMessageAfterEventSignal;
   public readonly packSettingChange: PackSettingChangeAfterEventSignal;
   public readonly pistonActivate: PistonActivateAfterEventSignal;
   public readonly playerBreakBlock: PlayerBreakBlockAfterEventSignal;
   public readonly playerButtonInput: PlayerButtonInputAfterEventSignal;
   public readonly playerCancelBreakingBlock: PlayerCancelBreakingBlockAfterEventSignal;
   public readonly playerCraftRecipe: PlayerCraftRecipeAfterEventSignal;
   public readonly playerCursorItemGrab: PlayerCursorItemGrabAfterEventSignal;
   public readonly playerCursorItemRelease: PlayerCursorItemReleaseAfterEventSignal;
   public readonly playerDimensionChange: PlayerDimensionChangeAfterEventSignal;
   public readonly playerEmote: PlayerEmoteAfterEventSignal;
   public readonly playerGameModeChange: PlayerGameModeChangeAfterEventSignal;
   public readonly playerHotbarSelectedSlotChange: PlayerHotbarSelectedSlotChangeAfterEventSignal;
   public readonly playerInputModeChange: PlayerInputModeChangeAfterEventSignal;
   public readonly playerInputPermissionCategoryChange: PlayerInputPermissionCategoryChangeAfterEventSignal;
   public readonly playerInteractWithBlock: PlayerInteractWithBlockAfterEventSignal;
   public readonly playerInteractWithEntity: PlayerInteractWithEntityAfterEventSignal;
   public readonly playerInventoryItemChange: PlayerInventoryItemChangeAfterEventSignal;
   public readonly playerJoin: PlayerJoinAfterEventSignal;
   public readonly playerLeave: PlayerLeaveAfterEventSignal;
   public readonly playerPlaceBlock: PlayerPlaceBlockAfterEventSignal;
   public readonly playerSpawn: PlayerSpawnAfterEventSignal;
   public readonly playerStartBreakingBlock: PlayerStartBreakingBlockAfterEventSignal;
   public readonly playerSwingStart: PlayerSwingStartAfterEventSignal;
   public readonly playerUseNameTag: PlayerUseNameTagAfterEventSignal;
   public readonly portalActivate: PortalActivateAfterEventSignal;
   public readonly pressurePlatePop: PressurePlatePopAfterEventSignal;
   public readonly pressurePlatePush: PressurePlatePushAfterEventSignal;
   public readonly projectileHitBlock: ProjectileHitBlockAfterEventSignal;
   public readonly projectileHitEntity: ProjectileHitEntityAfterEventSignal;
   public readonly soundCompleted: SoundCompletedAfterEventSignal;
   public readonly targetBlockHit: TargetBlockHitAfterEventSignal;
   public readonly tripWireTrip: TripWireTripAfterEventSignal;
   public readonly virtualContainerClose: VirtualContainerCloseAfterEventSignal;
   public readonly virtualContainerItemChange: VirtualContainerItemChangeAfterEventSignal;
   public readonly weatherChange: WeatherChangeAfterEventSignal;
   public readonly worldClockOnPaused: WorldClockOnPausedAfterEventSignal;
   public readonly worldClockOnResumed: WorldClockOnResumedAfterEventSignal;
   public readonly worldClockOnTimeMarker: WorldClockOnTimeMarkerAfterEventSignal;
   public readonly worldClockOnTimeModified: WorldClockOnTimeModifiedAfterEventSignal;
   public readonly worldLoad: WorldLoadAfterEventSignal;
   private constructor();
}
export class WorldBeforeEvents {
   public readonly chatSend: ChatSendBeforeEventSignal;
   public readonly effectAdd: EffectAddBeforeEventSignal;
   public readonly entityHeal: EntityHealBeforeEventSignal;
   public readonly entityHurt: EntityHurtBeforeEventSignal;
   public readonly entityItemPickup: EntityItemPickupBeforeEventSignal;
   public readonly entityRemove: EntityRemoveBeforeEventSignal;
   public readonly entityTamed: EntityTamedBeforeEventSignal;
   public readonly explosion: ExplosionBeforeEventSignal;
   public readonly itemUse: ItemUseBeforeEventSignal;
   public readonly playerBreakBlock: PlayerBreakBlockBeforeEventSignal;
   public readonly playerGameModeChange: PlayerGameModeChangeBeforeEventSignal;
   public readonly playerInteractWithBlock: PlayerInteractWithBlockBeforeEventSignal;
   public readonly playerInteractWithEntity: PlayerInteractWithEntityBeforeEventSignal;
   public readonly playerLeave: PlayerLeaveBeforeEventSignal;
   public readonly playerPlaceBlock: PlayerPlaceBlockBeforeEventSignal;
   public readonly weatherChange: WeatherChangeBeforeEventSignal;
   public readonly worldClockOnRestart: WorldClockOnRestartBeforeEventSignal;
   private constructor();
}
export class WorldClock {
   public isPaused: boolean;
   public readonly name: string;
   public time: number;
   public readonly timeMarkers: Array<TimeMarker>;
   public addTimeMarker(timeMarkerOptions: TimeMarkerOptions): void;
   public removeTimeMarker(timeMarker: string | TimeMarker): void;
   public rewindTo(timeMarker: string | TimeMarker): void;
   public set(timeMarker: string | TimeMarker): void;
   public skipTo(timeMarker: string | TimeMarker): void;
   private constructor();
}
export class WorldClockOnPausedAfterEvent {
   public readonly clock: WorldClock;
   private constructor();
}
export class WorldClockOnPausedAfterEventSignal {
   public subscribe(callback: (arg0: WorldClockOnPausedAfterEvent)=>void, options?: WorldClockEventOptions): (arg0: WorldClockOnPausedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: WorldClockOnPausedAfterEvent)=>void): void;
   private constructor();
}
export class WorldClockOnRestartBeforeEvent {
   public cancel: boolean;
   public readonly clock: WorldClock;
   public newTime: number;
   private constructor();
}
export class WorldClockOnRestartBeforeEventSignal {
   public subscribe(callback: (arg0: WorldClockOnRestartBeforeEvent)=>void, options?: WorldClockEventOptions): (arg0: WorldClockOnRestartBeforeEvent)=>void;
   public unsubscribe(callback: (arg0: WorldClockOnRestartBeforeEvent)=>void): void;
   private constructor();
}
export class WorldClockOnResumedAfterEvent {
   public readonly clock: WorldClock;
   private constructor();
}
export class WorldClockOnResumedAfterEventSignal {
   public subscribe(callback: (arg0: WorldClockOnResumedAfterEvent)=>void, options?: WorldClockEventOptions): (arg0: WorldClockOnResumedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: WorldClockOnResumedAfterEvent)=>void): void;
   private constructor();
}
export class WorldClockOnTimeMarkerAfterEvent {
   public readonly clock: WorldClock;
   public readonly timeMarker: TimeMarker;
   private constructor();
}
export class WorldClockOnTimeMarkerAfterEventSignal {
   public subscribe(callback: (arg0: WorldClockOnTimeMarkerAfterEvent)=>void, options?: WorldClockTimeMarkerEventOptions): (arg0: WorldClockOnTimeMarkerAfterEvent)=>void;
   public unsubscribe(callback: (arg0: WorldClockOnTimeMarkerAfterEvent)=>void): void;
   private constructor();
}
export class WorldClockOnTimeModifiedAfterEvent {
   public readonly clock: WorldClock;
   private constructor();
}
export class WorldClockOnTimeModifiedAfterEventSignal {
   public subscribe(callback: (arg0: WorldClockOnTimeModifiedAfterEvent)=>void, options?: WorldClockEventOptions): (arg0: WorldClockOnTimeModifiedAfterEvent)=>void;
   public unsubscribe(callback: (arg0: WorldClockOnTimeModifiedAfterEvent)=>void): void;
   private constructor();
}
export class WorldClockRegistry {
   public registerClock(name: string, registrationOptions?: WorldClockRegistrationOptions): void;
   private constructor();
}
export class WorldLoadAfterEvent {
   private constructor();
}
export class WorldLoadAfterEventSignal {
   public subscribe(callback: (arg0: WorldLoadAfterEvent)=>void): (arg0: WorldLoadAfterEvent)=>void;
   public unsubscribe(callback: (arg0: WorldLoadAfterEvent)=>void): void;
   private constructor();
}

export const HudElementsCount = 13;
export const HudVisibilityCount = 2;
export const isInternal = true;
export const MoonPhaseCount = 8;
export const TicksPerDay = 24000;
export const TicksPerSecond = 20;

export const system: System;
export const world: World;


//@ts-ignore
export class BlockCustomComponentAlreadyRegisteredError extends Error {
   private constructor();
}
//@ts-ignore
export class BlockCustomComponentReloadNewComponentError extends Error {
   private constructor();
}
//@ts-ignore
export class BlockCustomComponentReloadNewEventError extends Error {
   private constructor();
}
//@ts-ignore
export class BlockCustomComponentReloadVersionError extends Error {
   private constructor();
}
//@ts-ignore
export class BookError extends Error {
   public readonly reason: BookErrorReason;
   private constructor();
}
//@ts-ignore
export class BookPageContentError extends Error {
   public readonly pageIndex: number;
   public readonly reason: BookErrorReason;
   private constructor();
}
//@ts-ignore
export class CommandError extends Error {
   private constructor();
}
//@ts-ignore
export class ContainerRulesError extends Error {
   public readonly reason: ContainerRulesErrorReason;
   private constructor();
}
//@ts-ignore
export class CustomCommandError extends Error {
   public readonly reason: CustomCommandErrorReason;
   private constructor();
}
//@ts-ignore
export class CustomComponentInvalidRegistryError extends Error {
   private constructor();
}
//@ts-ignore
export class CustomComponentNameError extends Error {
   public readonly reason: CustomComponentNameErrorReason;
   private constructor();
}
//@ts-ignore
export class CustomDimensionAlreadyRegisteredError extends Error {
   private constructor();
}
//@ts-ignore
export class CustomDimensionInvalidRegistryError extends Error {
   private constructor();
}
//@ts-ignore
export class CustomDimensionNameError extends Error {
   private constructor();
}
//@ts-ignore
export class CustomDimensionReloadNewDimensionError extends Error {
   private constructor();
}
//@ts-ignore
export class EnchantmentLevelOutOfBoundsError extends Error {
   private constructor();
}
//@ts-ignore
export class EnchantmentTypeNotCompatibleError extends Error {
   private constructor();
}
//@ts-ignore
export class EnchantmentTypeUnknownIdError extends Error {
   private constructor();
}
//@ts-ignore
export class EntitySpawnError extends Error {
   private constructor();
}
//@ts-ignore
export class FogSettingsError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidBlockComponentError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidContainerError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidContainerSlotError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidEntityComponentError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidEntityError extends Error {
   public readonly id: string;
   public readonly type: string;
   private constructor();
}
//@ts-ignore
export class InvalidItemStackError extends Error {
   public readonly itemType: ItemType;
   private constructor();
}
//@ts-ignore
export class InvalidIteratorError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidPotionDeliveryTypeError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidPotionEffectTypeError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidRecipeError extends Error {
   public readonly recipeId: string;
   private constructor();
}
//@ts-ignore
export class InvalidStructureError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidWaypointError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidWaypointTextureSelectorError extends Error {
   private constructor();
}
//@ts-ignore
export class ItemCustomComponentAlreadyRegisteredError extends Error {
   private constructor();
}
//@ts-ignore
export class ItemCustomComponentReloadNewComponentError extends Error {
   private constructor();
}
//@ts-ignore
export class ItemCustomComponentReloadNewEventError extends Error {
   private constructor();
}
//@ts-ignore
export class ItemCustomComponentReloadVersionError extends Error {
   private constructor();
}
//@ts-ignore
export class LocationInUnloadedChunkError extends Error {
   private constructor();
}
//@ts-ignore
export class LocationOutOfWorldBoundariesError extends Error {
   private constructor();
}
//@ts-ignore
export class LocatorBarError extends Error {
   public readonly reason: LocatorBarErrorReason;
   private constructor();
}
//@ts-ignore
export class NamespaceNameError extends Error {
   public readonly reason: NamespaceNameErrorReason;
   private constructor();
}
//@ts-ignore
export class PlaceJigsawError extends Error {
   private constructor();
}
//@ts-ignore
export class PrimitiveShapeError extends Error {
   private constructor();
}
//@ts-ignore
export class RawMessageError extends Error {
   private constructor();
}
//@ts-ignore
export class SpawnRulesInvalidRegistryError extends Error {
   private constructor();
}
//@ts-ignore
export class TickingAreaError extends Error {
   public readonly reason: TickingAreaErrorReason;
   private constructor();
}
//@ts-ignore
export class UnloadedChunksError extends Error {
   private constructor();
}
//@ts-ignore
export class VirtualContainerOpenError extends Error {
   public readonly reason: VirtualContainerOpenErrorReason;
   private constructor();
}
//@ts-ignore
export class WorldClockAddTimeMarkerError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockInvalidRegistryError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockInvalidTimeMarkerError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockNotFoundError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockRegistrationError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockReloadNewWorldClockError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockReloadTimeMarkerError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockRemoveMinecraftTimeMarkerError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockRewindError extends Error {
   private constructor();
}
//@ts-ignore
export class WorldClockTimeMarkerNotFoundError extends Error {
   private constructor();
}