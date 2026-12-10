import * as common from "@minecraft/common";
import * as server from "@minecraft/server";

export enum AudioSettingsProperty {
   AreSoundsMuted = "AreSoundsMuted",
   IsMusicMuted = "IsMusicMuted",
}
export enum Axis {
   None = 0,
   X = 1,
   Y = 2,
   Z = 4,
}
export enum BlockMaskListType {
   Disabled = "Disabled",
   Mask = "Mask",
   Replace = "Replace",
}
export enum BlockPaletteItemType {
   Probability = 1,
   Simple = 0,
}
export enum BlockUtilityExtrudeDirection {
   Down = 0,
   East = 5,
   North = 2,
   South = 3,
   Up = 1,
   West = 4,
}
export enum BlockUtilityFloodMatchCriteria {
   Custom = 3,
   NonAir = 0,
   SameBlockType = 1,
   SameBlockTypeAndStates = 4,
   Solid = 2,
}
export enum BrushDirectionalPlacementMode {
   CameraFromAbove = 5,
   CameraFromBelow = 6,
   CameraLeft = 3,
   CameraRight = 4,
   FrontFaceNegX = 8,
   FrontFaceNegY = 12,
   FrontFaceNegZ = 10,
   FrontFacePosX = 7,
   FrontFacePosY = 11,
   FrontFacePosZ = 9,
   IgnoreCamera = 0,
   NormalCamera = 1,
   OppositeCamera = 2,
   Random2Axes = 13,
   Random3Axes = 14,
}
export enum BrushElevationMode {
   Lower = 1,
   Raise = 0,
}
export enum ContiguousSelectionType {
   AllBlocks = 3,
   Custom = 4,
   SameBlock = 0,
   SameBlockAndStates = 1,
   SolidBlocks = 2,
}
export enum CursorControlMode {
   Fixed = 3,
   Keyboard = 0,
   KeyboardAndMouse = 2,
   Mouse = 1,
}
export enum CursorPrecisionMode {
   Block = 0,
   Point = 1,
}
export enum CursorTargetMode {
   Block = 0,
   Face = 1,
}
export enum DaylightCycle {
   AlwaysDay = 1,
   LockTime = 2,
   Normal = 0,
}
export enum DirectionAxisLock {
   None = 0,
   X = 1,
   XY = 3,
   XYZ = 7,
   XZ = 5,
   Y = 2,
   YZ = 6,
   Z = 4,
}
export enum EditorMode {
   Crosshair = "Crosshair",
   Tool = "Tool",
}
export enum EntityOperationType {
   Create = 0,
   Delete = 1,
}
export enum FlattenMode {
   Both = 0,
   Down = 1,
   Up = 2,
}
export enum GamePublishSetting {
   FriendsOfFriends = 3,
   FriendsOnly = 2,
   InviteOnly = 1,
   NoMultiPlay = 0,
   Public = 4,
}
export enum GraphicsSettingsProperty {
   DisableBlockEntityRendering = "DisableBlockEntityRendering",
   DisableCloudRendering = "DisableCloudRendering",
   DisableEntityRendering = "DisableEntityRendering",
   DisableParticleRendering = "DisableParticleRendering",
   DisableTerrainRendering = "DisableTerrainRendering",
   DisableWeatherRendering = "DisableWeatherRendering",
   GraphicsMode = "GraphicsMode",
   NightVision = "NightVision",
   ShowChat = "ShowChat",
   ShowChunkBoundaries = "ShowChunkBoundaries",
   ShowCompass = "ShowCompass",
   ShowInvisibleBlocks = "ShowInvisibleBlocks",
   ShowToastNotifications = "ShowToastNotifications",
}
export enum InputModifier {
   Alt = 2,
   Any = 15,
   Control = 4,
   None = 1,
   Shift = 8,
   Unused = 0,
}
export enum LogChannel {
   All = 3,
   Message = 1,
   Toast = 2,
}
export enum MinimapMarkerType {
   Custom = 2,
   Location = 1,
   Multiplayer = 0,
}
export enum MinimapTrackingMode {
   FollowPlayer = 0,
   FreeCenter = 1,
}
export enum MinimapViewType {
   BlockView = 0,
   CustomBiomeView = 1,
}
export enum MouseActionCategory {
   Button = 1,
   Drag = 3,
   Wheel = 2,
}
export enum MouseCursorIconType {
   Crosshair = "Crosshair",
   Default = "Default",
   Move = "Move",
   NotAllowed = "NotAllowed",
   Wait = "Wait",
}
export enum PaintCompletionState {
   Canceled = 1,
   Failed = 2,
   Success = 0,
}
export enum PaintMode {
   BlockPaint = 0,
   Elevation = 5,
   Flatten = 4,
   FreehandSelect = 1,
   Roughen = 3,
   Smooth = 2,
}
export enum Plane {
   None = 0,
   XY = 1,
   XZ = 2,
   YZ = 4,
}
export enum PrimitiveType {
   AxialSphere = 5,
   Box = 1,
   Cone = 11,
   Cuboid = 10,
   Cylinder = 7,
   Disc = 4,
   Ellipsoid = 9,
   Line = 2,
   Pyramid = 8,
   Text = 0,
   WireframeMesh = 12,
}
export enum ProjectExportType {
   PlayableWorld = 0,
   ProjectBackup = 1,
   ShareableWorld = 3,
   WorldTemplate = 2,
}
export enum RenderPlaneGridResolution {
   EightBlocks = "EightBlocks",
   FourBlocks = "FourBlocks",
   None = "None",
   OneBlock = "OneBlock",
   SixteenBlocks = "SixteenBlocks",
}
export enum SelectionVolumeEventType {
   Add = 2,
   Clear = 6,
   Move = 5,
   Remove = 3,
   Set = 1,
   Translate = 4,
}
export enum SpeedSettingsProperty {
   FlySpeedMultiplier = "FlySpeedMultiplier",
}
export enum SplineType {
   Hermite = 1,
   Line = 0,
}
export enum StructureSource {
   BehaviorPack = 0,
   EditorProject = 1,
   File = 2,
   Level = 3,
}
export enum ThemeSettingsColorKey {
   Caret = "Caret",
   Confirm1 = "Confirm1",
   Confirm2 = "Confirm2",
   Confirm3 = "Confirm3",
   ConfirmFill = "ConfirmFill",
   ControlsGeneralFill = "ControlsGeneralFill",
   ControlsGeneralHighlight = "ControlsGeneralHighlight",
   Coordinate1 = "Coordinate1",
   Coordinate2 = "Coordinate2",
   Coordinate3 = "Coordinate3",
   CoordinateControlX = "CoordinateControlX",
   CoordinateControlY = "CoordinateControlY",
   CoordinateControlZ = "CoordinateControlZ",
   CursorVolumeBorder = "CursorVolumeBorder",
   CursorVolumeFill = "CursorVolumeFill",
   Destroy1 = "Destroy1",
   Destroy2 = "Destroy2",
   Destroy3 = "Destroy3",
   DestroyFill = "DestroyFill",
   DisableBackground = "DisableBackground",
   DisableFill = "DisableFill",
   DisableOutline = "DisableOutline",
   DisableText = "DisableText",
   DropDown1 = "DropDown1",
   DropDown2 = "DropDown2",
   DropDown3 = "DropDown3",
   ElementBorder = "ElementBorder",
   Error = "Error",
   FocusErrorOutline = "FocusErrorOutline",
   FocusOutline = "FocusOutline",
   HeaderBackground = "HeaderBackground",
   HotbarOutline = "HotbarOutline",
   Info1 = "Info1",
   Info2 = "Info2",
   Info3 = "Info3",
   InfoFill = "InfoFill",
   PanelBackground = "PanelBackground",
   PanelBorder = "PanelBorder",
   PlacementVolumeBorder = "PlacementVolumeBorder",
   PlacementVolumeFill = "PlacementVolumeFill",
   PrefillVolumeBorder = "PrefillVolumeBorder",
   PrefillVolumeFill = "PrefillVolumeFill",
   PrimaryActive = "PrimaryActive",
   PrimaryAttention = "PrimaryAttention",
   PrimaryBackground1 = "PrimaryBackground1",
   PrimaryBackground2 = "PrimaryBackground2",
   PrimaryBackground3 = "PrimaryBackground3",
   PrimaryBackground4 = "PrimaryBackground4",
   PrimaryDefault = "PrimaryDefault",
   PrimaryDisable = "PrimaryDisable",
   PrimaryMute = "PrimaryMute",
   ScrollBar = "ScrollBar",
   SecondaryActive = "SecondaryActive",
   SecondaryAttention = "SecondaryAttention",
   SecondaryBackground1 = "SecondaryBackground1",
   SecondaryBackground2 = "SecondaryBackground2",
   SecondaryBackground3 = "SecondaryBackground3",
   SecondaryDefault = "SecondaryDefault",
   SecondaryDisable = "SecondaryDisable",
   SecondaryMute = "SecondaryMute",
   SelectionVolumeBorder = "SelectionVolumeBorder",
   SelectionVolumeFill = "SelectionVolumeFill",
   SelectionVolumeOutlineBorder = "SelectionVolumeOutlineBorder",
   SelectionVolumeOutlineFill = "SelectionVolumeOutlineFill",
   TitleBarBackground = "TitleBarBackground",
   ViewportOutline = "ViewportOutline",
   Warning = "Warning",
}
export enum TransactionProcessState {
   Ended = "Ended",
   Started = "Started",
}
export enum WidgetCollisionType {
   Bounds = 2,
   None = 0,
   Radius = 1,
}
export enum WidgetComponentType {
   BoundingBox = "BoundingBox",
   Clipboard = "Clipboard",
   Entity = "Entity",
   Gizmo = "Gizmo",
   Grid = "Grid",
   Guide = "Guide",
   RenderPlane = "RenderPlane",
   RenderPrim = "RenderPrim",
   Spline = "Spline",
   Text = "Text",
   VolumeOutline = "VolumeOutline",
}
export enum WidgetGizmoEventType {
   CornerGrabbed = "CornerGrabbed",
   CornerMoved = "CornerMoved",
   CornerReleased = "CornerReleased",
   OriginActivated = "OriginActivated",
   OriginDeactivated = "OriginDeactivated",
   OriginGrabbed = "OriginGrabbed",
   OriginMoved = "OriginMoved",
   OriginReleased = "OriginReleased",
}
export enum WidgetGizmoRotationEventType {
   Cancelled = "Cancelled",
   Grabbed = "Grabbed",
   Moved = "Moved",
   Released = "Released",
}
export enum WidgetGizmoScaleMode {
   Screen = 1,
   World = 0,
}
export enum WidgetGroupSelectionMode {
   Multiple = "Multiple",
   None = "None",
   Single = "Single",
}
export enum WidgetGuideSensorBlockFilter {
   Any = 0,
   Collidable = 1,
   FullBlocks = 2,
}
export enum WidgetGuideSensorDirection {
   All = 63,
   NegativeX = 32,
   NegativeY = 2,
   NegativeZ = 8,
   None = 0,
   PositiveX = 16,
   PositiveY = 1,
   PositiveZ = 4,
}
export enum WidgetMouseButtonActionType {
   Drag = 2,
   Pressed = 0,
   Released = 1,
}
export enum WorldGeneratorType {
   Flat = "Flat",
   Nether = "Nether",
   Overworld = "Overworld",
   TheEnd = "TheEnd",
   Void = "Void",
}

export interface BlockMaskList {
   blockList: Array<server.BlockPermutation | server.BlockType | string>;
   maskType: BlockMaskListType;
}
export interface BlockUtilityManifest {
   entries: Array<BlockUtilityManifestEntry>;
   totalBlocks: number;
}
export interface BlockUtilityManifestEntry {
   blockIdentifier: string;
   count: number;
}
export interface ClipboardReadOptions {
   includeBlocks?: boolean;
   includeEntities?: boolean;
}
export interface ClipboardWriteOptions {
   excludeAirBlocks?: boolean;
   includeBlocks?: boolean;
   includeEntities?: boolean;
   integrity?: number;
   integritySeed?: string;
   mirror?: server.StructureMirrorAxis;
   normalizedOrigin?: server.Vector3;
   offset?: server.Vector3;
   rotation?: server.StructureRotation;
   waterlogged?: boolean;
}
export interface ContiguousSelectionProperties {
   checkForAdjacentFace?: boolean;
   contiguousSelectionBlockList?: Array<string>;
   contiguousSelectionType?: ContiguousSelectionType;
   fullSelectionToleranceLevel?: number;
   isFace?: boolean;
   selectionDirection?: number;
   size?: number;
   startingLocation?: server.Vector3;
}
export interface CursorPosition {
   FaceDirection: number;
   Position: server.Vector3;
}
export interface CursorProperties {
   controlMode?: CursorControlMode;
   directionAxisLock?: DirectionAxisLock;
   fillColor?: server.RGBA;
   fixedModeDistance?: number;
   offset?: server.Vector3;
   outlineColor?: server.RGBA;
   precisionMode?: CursorPrecisionMode;
   projectThroughLiquid?: boolean;
   targetMode?: CursorTargetMode;
   visible?: boolean;
}
export interface CursorRay {
   end: server.Vector3;
   hit: boolean;
   start: server.Vector3;
}
export interface EditorStructureCreateOptions {
   dimension?: server.Dimension;
   includeBlocks?: boolean;
   includeEntities?: boolean;
}
export interface EditorStructureSearchOptions {
   displayName?: string;
   id?: string;
   sources?: Array<StructureSource>;
   structureName?: string;
   structureNamespace?: string;
   tags?: Array<string>;
}
export interface ExtensionOptionalParameters {
   description?: string;
   notes?: string;
   toolGroupId?: string;
}
export interface GameOptions {
   bedsWork?: boolean;
   bonusChest?: boolean;
   cheats?: boolean;
   commandBlockEnabled?: boolean;
   commandBlockOutput?: boolean;
   daylightCycle?: DaylightCycle;
   difficulty?: server.Difficulty;
   dimensionId?: string;
   disableWeather?: boolean;
   drowningDamage?: boolean;
   educationEdition?: boolean;
   entitiesDropLoot?: boolean;
   exportType?: ProjectExportType;
   fallDamage?: boolean;
   fireDamage?: boolean;
   fireSpreads?: boolean;
   freezeDamage?: boolean;
   friendlyFire?: boolean;
   functionCommandLimit?: number;
   gameMode?: server.GameMode;
   hardcore?: boolean;
   immediateRespawn?: boolean;
   insomnia?: boolean;
   keepAnnotations?: boolean;
   keepInventory?: boolean;
   keepPlayerData?: boolean;
   lanVisibility?: boolean;
   limitedCrafting?: boolean;
   maxCommandChainLength?: number;
   mobGriefing?: boolean;
   mobLoot?: boolean;
   mobSpawning?: boolean;
   multiplayerGame?: boolean;
   naturalRegeneration?: boolean;
   playerAccess?: GamePublishSetting;
   playerPermissions?: server.PlayerPermissionLevel;
   playerWaypoints?: server.PlayerWaypointsMode;
   randomTickSpeed?: number;
   recipeUnlocking?: boolean;
   respawnBlocksExplode?: boolean;
   respawnRadius?: number;
   sendCommandFeedback?: boolean;
   showBorderEffect?: boolean;
   showCoordinates?: boolean;
   showDaysPlayed?: boolean;
   showDeathMessage?: boolean;
   showItemTags?: boolean;
   simulationDistance?: number;
   sleepSkipPercent?: number;
   spawnPosition?: server.Vector3;
   startingMap?: boolean;
   tileDrops?: boolean;
   timeOfDay?: number;
   tntExplodes?: boolean;
   weather?: number;
   worldName?: string;
}
export interface GuidePlane {
   fillColor: server.RGBA;
   normal: server.Vector3;
   origin: server.Vector3;
   outlineColor: server.RGBA;
   planeId: string;
   visible: boolean;
}
export interface LocalizationEntry {
   id: string;
   props?: Array<string>;
}
export interface LogProperties {
   alert?: boolean;
   channelMask?: LogChannel;
   player?: server.Player;
   subMessage?: LocalizationEntry | string;
   tags?: Array<string>;
}
export interface MinimapCreateOptions {
   dataId?: string;
   freeCenter?: server.VectorXZ;
   trackingMode?: MinimapTrackingMode;
   yLevel?: number;
}
export interface MinimapMarkerData {
   clickable: boolean;
   color: server.RGBA;
   label: string;
   position: server.Vector3;
   rotation: number;
   tooltip: string;
}
export interface ProjectExportOptions {
   alwaysDay?: boolean;
   difficulty?: server.Difficulty;
   disableWeather?: boolean;
   exportName?: string;
   exportType: ProjectExportType;
   gameMode?: server.GameMode;
   initialTimOfDay?: number;
}
export interface QuickExtrudeProperties {
   checkForAdjacentFace?: boolean;
   contiguousSelectionBlockList?: Array<string>;
   contiguousSelectionType?: ContiguousSelectionType;
   isShrink?: boolean;
   layerCount?: number;
   selectionDirection?: number;
   size?: number;
   startingLocation?: server.Vector3;
}
export interface SelectionManifestData {
   entries: Array<SelectionManifestEntry>;
   generationId: number;
   inProgress: boolean;
   processedBlocks: number;
   progress: number;
   totalBlocks: number;
}
export interface SelectionManifestEntry {
   blockIdentifier: string;
   count: number;
}
export interface WeightedBlock {
   block: server.BlockType;
   weight: number;
}
export interface WidgetComponentBaseOptions {
   lockToSurface?: boolean;
   offset?: server.Vector3;
   visible?: boolean;
}
export interface WidgetComponentBoundingBoxLimit {
   max: server.Vector3;
   maxBlockVolume?: number;
   min: server.Vector3;
}
//@ts-ignore
export interface WidgetComponentBoundingBoxOptions extends WidgetComponentBaseOptions {
   boundsOffset?: server.Vector3;
   enableResizeHandles?: Axis;
   hullColor?: server.RGBA;
   limit?: WidgetComponentBoundingBoxLimit;
   mirror?: server.StructureMirrorAxis;
   normalizedOrigin?: server.Vector3;
   outlineColor?: server.RGBA;
   rotation?: server.StructureRotation;
   scaleMode?: WidgetGizmoScaleMode;
   showWorldIntersections?: boolean;
   stateChangeEvent?: (arg0: WidgetComponentBoundingBoxStateChangeEventParameters)=>void;
   visibleHull?: boolean;
}
//@ts-ignore
export interface WidgetComponentClipboardOptions extends WidgetComponentBaseOptions {
   clipboardOffset?: server.Vector3;
   highlightHullColor?: server.RGBA;
   highlightOutlineColor?: server.RGBA;
   hullColor?: server.RGBA;
   mirror?: server.StructureMirrorAxis;
   normalizedOrigin?: server.Vector3;
   outlineColor?: server.RGBA;
   rotation?: server.StructureRotation;
   showOutline?: boolean;
}
//@ts-ignore
export interface WidgetComponentEntityOptions extends WidgetComponentBaseOptions {
   deselectedAnimation?: string;
   isClickable?: boolean;
   selectedAnimation?: string;
}
//@ts-ignore
export interface WidgetComponentGizmoOptions extends WidgetComponentBaseOptions {
   axes?: Axis;
   constrainToBlockCenters?: boolean;
   enablePlanes?: boolean;
   normalizedAutoOffset?: server.Vector3;
   rotationAxes?: Axis;
   scaleMode?: WidgetGizmoScaleMode;
   stateChangeEvent?: (arg0: WidgetComponentGizmoStateChangeEventParameters)=>void;
}
//@ts-ignore
export interface WidgetComponentGridOptions extends WidgetComponentBaseOptions {
   color?: server.RGBA;
   gridCount?: server.Vector2;
   gridSize?: server.Vector2;
   plane?: Plane;
}
//@ts-ignore
export interface WidgetComponentGuideOptions extends WidgetComponentBaseOptions {
   blockFilter?: WidgetGuideSensorBlockFilter;
   directions?: WidgetGuideSensorDirection;
}
//@ts-ignore
export interface WidgetComponentRenderPlaneOptions extends WidgetComponentBaseOptions {
   fillColor?: server.RGBA;
   gridResolution?: RenderPlaneGridResolution;
   maxSizeChunks?: number;
   normal?: server.Vector3;
   outlineColor?: server.RGBA;
}
//@ts-ignore
export interface WidgetComponentRenderPrimitiveOptions extends WidgetComponentBaseOptions {
}
//@ts-ignore
export interface WidgetComponentSplineOptions extends WidgetComponentBaseOptions {
   controlPoints: Array<Widget>;
   splineType?: SplineType;
}
//@ts-ignore
export interface WidgetComponentTextOptions extends WidgetComponentBaseOptions {
   color?: server.RGBA;
}
//@ts-ignore
export interface WidgetComponentVolumeOutlineOptions extends WidgetComponentBaseOptions {
   highlightHullColor?: server.RGBA;
   highlightOutlineColor?: server.RGBA;
   hullColor?: server.RGBA;
   mirror?: server.StructureMirrorAxis;
   normalizedOrigin?: server.Vector3;
   outlineColor?: server.RGBA;
   rotation?: server.StructureRotation;
   showHighlightOutline?: boolean;
   showOutline?: boolean;
   volumeOffset?: server.Vector3;
}
export interface WidgetCreateOptions {
   bindPositionToBlockCursor?: boolean;
   collisionOffset?: server.Vector3;
   collisionRadius?: number;
   collisionType?: WidgetCollisionType;
   dimensionId?: string;
   ignoreEditorModeVisibilityOverride?: boolean;
   lockToSurface?: boolean;
   selectable?: boolean;
   snapToBlockLocation?: boolean;
   stateChangeEvent?: (arg0: WidgetStateChangeEventData)=>void;
   visible?: boolean;
   widgetName?: string;
   worldBoundsMax?: server.Vector3;
   worldBoundsMin?: server.Vector3;
}
export interface WidgetGroupCreateOptions {
   groupSelectionMode?: WidgetGroupSelectionMode;
   showBounds?: boolean;
   visible?: boolean;
}
export interface WireframeMeshOptions {
   alpha?: number;
   rotation?: server.Vector3;
   scale?: server.Vector3;
}

export class AudioSettings {
   public get(property: AudioSettingsProperty): (boolean | number | undefined);
   public getAll(): Record<string,boolean | number | undefined>;
   public set(property: AudioSettingsProperty, value: boolean | number): void;
   public setAll(properties: Record<string,boolean | number | undefined>): void;
   private constructor();
}
export class BlockPalette {
   public constructor();
   public getItem(index: number): IBlockPaletteItem;
   public removeItemAt(index: number): void;
   public removeItems(): void;
   public setItem(blockPaletteItem: IBlockPaletteItem, index: number): void;
}
export class BlockPaletteManager {
   public addOrReplacePalette(paletteId: string, palette: BlockPalette): void;
   public getPalette(paletteId: string): (BlockPalette | undefined);
   public getPaletteIdList(): Array<string>;
   public getPaletteItem(paletteId: string, index: number): IBlockPaletteItem;
   public getPrimaryPalette(): BlockPalette;
   public getSelectedBlockType(): server.BlockType;
   public getSelectedItem(): IBlockPaletteItem;
   public removePalette(paletteId: string): void;
   public setPaletteItem(paletteId: string, index: number, item: IBlockPaletteItem): void;
   public setPrimaryPalette(paletteId: string): void;
   public setSelectedItem(item: IBlockPaletteItem): void;
   private constructor();
}
export class BlockPaletteSelectedItemChangeAfterEvent {
   public readonly selectedPaletteItem: IBlockPaletteItem;
   private constructor();
}
export class BlockPaletteSelectedItemChangeAfterEventSignal {
   public subscribe(callback: (arg0: BlockPaletteSelectedItemChangeAfterEvent)=>void): (arg0: BlockPaletteSelectedItemChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: BlockPaletteSelectedItemChangeAfterEvent)=>void): void;
   private constructor();
}
export class BlockUtilities {
   public fillVolume(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, block?: server.BlockPermutation | server.BlockType | string): void;
   public findObscuredBlocksWithinVolume(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume): RelativeVolumeListBlockVolume;
   public getContiguousSelection(properties?: ContiguousSelectionProperties): RelativeVolumeListBlockVolume;
   public getDimensionLocationBoundingBox(): server.BlockBoundingBox;
   public getDimensionMaxLocation(): server.Vector3;
   public getDimensionMinLocation(): server.Vector3;
   public getFacePreviewSelection(properties?: QuickExtrudeProperties): server.ListBlockVolume;
   public isHighPriorityFillBlock(block: server.BlockPermutation | server.BlockType | string, location: server.Vector3): boolean;
   public isLocationInsideCurrentDimensionBounds(locationOrVolumeOrBounds: server.BlockBoundingBox | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): boolean;
   public quickExtrude(properties?: QuickExtrudeProperties): void;
   public shrinkWrapVolume(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume): RelativeVolumeListBlockVolume;
   public trimVolumeToFitContents(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, retainMarqueeAfterTrimming: boolean, ignoreLiquid: boolean, ignoreNoCollision: boolean, blockMask?: BlockMaskList): RelativeVolumeListBlockVolume;
   private constructor();
}
export class BlockUtilityShapeVolumeOptionsCone {
   public constructor(width: number, height: number, depth: number, rotX?: number, rotY?: number, rotZ?: number, isHollow?: boolean, thickness?: number);
}
export class BlockUtilityShapeVolumeOptionsCuboid {
   public constructor(width: number, height: number, depth: number, rotX?: number, rotY?: number, rotZ?: number, isHollow?: boolean, thickness?: number);
}
export class BlockUtilityShapeVolumeOptionsCylinder {
   public constructor(width: number, height: number, depth: number, rotX?: number, rotY?: number, rotZ?: number, isHollow?: boolean, thickness?: number);
}
export class BlockUtilityShapeVolumeOptionsEllipsoid {
   public constructor(width: number, height: number, depth: number, rotX?: number, rotY?: number, rotZ?: number, isHollow?: boolean, thickness?: number);
}
export class BlockUtilityShapeVolumeOptionsPyramid {
   public constructor(width: number, height: number, depth: number, rotX?: number, rotY?: number, rotZ?: number, isHollow?: boolean, thickness?: number);
}
export class BlockUtilityTasks {
   public createShapeVolume(options: BlockUtilityShapeVolumeOptionsCone | BlockUtilityShapeVolumeOptionsCuboid | BlockUtilityShapeVolumeOptionsCylinder | BlockUtilityShapeVolumeOptionsEllipsoid | BlockUtilityShapeVolumeOptionsPyramid, maxBlocksPerTick?: number): VolumeTaskPromise;
   public extrude(location: server.Vector3, direction?: BlockUtilityExtrudeDirection, faceRadius?: number, layerCount?: number, isShrink?: boolean, criteria?: BlockUtilityFloodMatchCriteria, customBlockList?: Array<string>, maxBlocksPerTick?: number, buildGeometry?: boolean, tolerance?: number, faceVolume?: server.BlockVolumeBase | RelativeVolumeListBlockVolume): VolumeTaskPromise;
   public fillVolume(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, block?: server.BlockPermutation | server.BlockType | string, maxBlocksPerTick?: number): NumberTaskPromise;
   public findObscuredBlocksWithinVolume(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, maxBlocksPerTick?: number): VolumeTaskPromise;
   public floodSearch(location: server.Vector3, criteria?: BlockUtilityFloodMatchCriteria, radius?: number, customBlockList?: Array<string>, maxResultBlocks?: number, maxBlocksPerTick?: number, directionMask?: number): VolumeTaskPromise;
   public generateManifest(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, maxBlocksPerTick?: number): ManifestTaskPromise;
   public replaceBlocksInSelection(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, fromBlockIdentifier: string, toBlock?: server.BlockPermutation | server.BlockType | string, maxBlocksPerTick?: number): NumberTaskPromise;
   public shrinkWrapVolume(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, maxBlocksPerTick?: number): VolumeTaskPromise;
   public trimVolumeToFitContents(volume: server.BlockVolumeBase | RelativeVolumeListBlockVolume, retainMarqueeAfterTrimming: boolean, ignoreLiquid: boolean, ignoreNoCollision: boolean, blockMask?: BlockMaskList, maxBlocksPerTick?: number): VolumeTaskPromise;
   private constructor();
}
export class BrushShapeManager {
   public readonly activeBrushVolume?: RelativeVolumeListBlockVolume;
   public activateBrushTool(): void;
   public beginPainting(onComplete: (arg0: PaintCompletionState)=>void, pendingTransaction?: PendingTransaction): void;
   public clearBlockStateOverrides(): void;
   public deactivateBrushTool(): void;
   public disableItemPlacement(): void;
   public enableItemPlacement(itemType: server.ItemType, data?: number): void;
   public endPainting(cancelled: boolean): void;
   public getBrushShapeOffset(): server.Vector3;
   public getDirectionalPlacementMode(): BrushDirectionalPlacementMode;
   public getInverseEraseMode(): boolean;
   public isBrushPaintBusy(): boolean;
   public pushBlockStateOverride(stateName: string, stateValue: boolean | number | string): void;
   public setBlockFacePlacementBasedOnCamera(enabled: boolean): void;
   public setBrushMask(mask: BlockMaskList): void;
   public setBrushShape(shape: Array<server.Vector3> | RelativeVolumeListBlockVolume): void;
   public setBrushShapeOffset(offset: server.Vector3): void;
   public setBrushShapeVisible(visible: boolean): void;
   public setDirectionalPlacementMode(directionalPlacementMode: BrushDirectionalPlacementMode): void;
   public setElevationBrushRadius(elevationBrushRadius: number): void;
   public setElevationFalloff(elevationFalloff: number): void;
   public setElevationMode(elevationMode: BrushElevationMode): void;
   public setElevationSampleLayers(elevationSampleLayers: number): void;
   public setFlattenMode(flattenMode: FlattenMode): void;
   public setFlattenSmoothing(flattenSmoothing: number): void;
   public setFloorBlockOverride(floorBlockOverride: boolean): void;
   public setInverseEraseMode(inverseEraseMode: boolean): void;
   public setPendingTransaction(pendingTransaction?: PendingTransaction): void;
   public setTerrainStrength(terrainStrength: number): void;
   public singlePaint(onComplete: (arg0: PaintCompletionState)=>void, pendingTransaction?: PendingTransaction): void;
   public switchBrushPaintMode(paintMode: PaintMode): void;
   private constructor();
}
export class ClipboardChangeAfterEvent {
   public readonly isPrimary: boolean;
   public readonly itemId: string;
   private constructor();
}
export class ClipboardChangeAfterEventSignal {
   public subscribe(callback: (arg0: ClipboardChangeAfterEvent)=>void): (arg0: ClipboardChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ClipboardChangeAfterEvent)=>void): void;
   private constructor();
}
export class ClipboardItem {
   public readonly id: string;
   public readonly isEmpty: boolean;
   public readonly normalizedOrigin: server.Vector3;
   public readonly originalWorldLocation: server.Vector3;
   public readonly size: server.Vector3;
   public clear(): void;
   public getPredictedWriteVolume(location: server.Vector3, options?: ClipboardWriteOptions): RelativeVolumeListBlockVolume;
   public readFromStructure(structure: EditorStructure): void;
   public readFromWorld(source: server.BlockVolumeBase | RelativeVolumeListBlockVolume, options?: ClipboardReadOptions): void;
   public writeToWorld(location: server.Vector3, options?: ClipboardWriteOptions, transaction?: PendingTransaction): boolean;
   private constructor();
}
export class ClipboardManager {
   public readonly clipboard: ClipboardItem;
   public create(): ClipboardItem;
   private constructor();
}
export class CurrentThemeChangeAfterEvent {
   public readonly id: string;
   private constructor();
}
export class CurrentThemeChangeAfterEventSignal {
   public subscribe(callback: (arg0: CurrentThemeChangeAfterEvent)=>void): (arg0: CurrentThemeChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: CurrentThemeChangeAfterEvent)=>void): void;
   private constructor();
}
export class CurrentThemeColorChangeAfterEvent {
   public readonly color: server.RGBA;
   public readonly colorKey: string;
   private constructor();
}
export class CurrentThemeColorChangeAfterEventSignal {
   public subscribe(callback: (arg0: CurrentThemeColorChangeAfterEvent)=>void): (arg0: CurrentThemeColorChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: CurrentThemeColorChangeAfterEvent)=>void): void;
   private constructor();
}
export class Cursor {
   public readonly faceDirection: number;
   public readonly isVisible: boolean;
   public readonly maxViewBlockDistance: number;
   public getCollisionPoint(): server.Vector3;
   public getDefaultProperties(): CursorProperties;
   public getPosition(): server.Vector3;
   public getProperties(): CursorProperties;
   public getRay(): CursorRay;
   public hide(): void;
   public moveBy(offset: server.Vector3): server.Vector3;
   public popPropertiesById(identifier: string): void;
   public pushPropertiesById(properties: CursorProperties, identifier: string): void;
   public resetToDefaultState(): void;
   public setProperties(properties: CursorProperties): void;
   public show(): void;
   public updatePropertiesById(properties: CursorProperties, identifier?: string): void;
   private constructor();
}
export class CursorPropertiesChangeAfterEvent {
   public readonly identifier?: string;
   public readonly position?: CursorPosition;
   public readonly properties: CursorProperties;
   private constructor();
}
export class CursorPropertyChangeAfterEventSignal {
   public subscribe(callback: (arg0: CursorPropertiesChangeAfterEvent)=>void): (arg0: CursorPropertiesChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: CursorPropertiesChangeAfterEvent)=>void): void;
   private constructor();
}
export class EditorConstants {
   public readonly maxBlockVolume: number;
   public readonly maxDynamicSelectionSize: server.Vector3;
   public readonly maxSelectionSize: server.Vector3;
   public readonly maxStructureOffset: server.Vector3;
   public readonly minStructureOffset: server.Vector3;
   private constructor();
}
export class EditorStructure {
   public readonly description: string;
   public readonly displayName: string;
   public readonly id: string;
   public readonly isValid: boolean;
   public readonly normalizedOrigin: server.Vector3;
   public readonly notes: string;
   public readonly offset: server.Vector3;
   public readonly originalWorldLocation: server.Vector3;
   public readonly size: server.Vector3;
   public readonly structureFullName: string;
   public readonly structureName: string;
   public readonly structureNamespace: string;
   public getBlockPermutation(location: server.Vector3): (server.BlockPermutation | undefined);
   public getIsWaterlogged(location: server.Vector3): boolean;
   public getTags(): Array<string>;
   public setBlockPermutation(location: server.Vector3, blockPermutation: server.BlockPermutation, waterlogged?: boolean): void;
   public setTags(tags: Array<string>): void;
   private constructor();
}
export class EditorStructureManager {
   public createEmpty(fullName: string, size: server.Vector3): EditorStructure;
   public createFromClipboardItem(item: ClipboardItem, fullName: string): EditorStructure;
   public createFromWorld(fullName: string, source: server.BlockVolumeBase | RelativeVolumeListBlockVolume, options?: EditorStructureCreateOptions): EditorStructure;
   public deleteStructure(id: string): void;
   public getExistingTags(): Array<string>;
   public getStructure(id: string): EditorStructure;
   public searchStructures(options?: EditorStructureSearchOptions): Array<EditorStructure>;
   private constructor();
}
export class Extension {
   public readonly defaultToolGroupId: string;
   public readonly description: string;
   public readonly name: string;
   public readonly notes: string;
   private constructor();
}
export class ExtensionContext {
   public readonly afterEvents: ExtensionContextAfterEvents;
   public readonly blockPalette: BlockPaletteManager;
   public readonly blockUtilities: BlockUtilities;
   public readonly blockUtilityTasks: BlockUtilityTasks;
   public readonly brushShapeManager: BrushShapeManager;
   public readonly clipboardManager: ClipboardManager;
   public readonly cursor: Cursor;
   public readonly extensionInfo: Extension;
   public readonly guidePlaneManager: GuidePlaneManager;
   public readonly minimapManager: MinimapManager;
   public readonly player: server.Player;
   public readonly selectionManager: SelectionManager;
   public readonly settings: SettingsManager;
   public readonly structureManager: EditorStructureManager;
   public readonly transactionManager: TransactionManager;
   public readonly widgetManager: WidgetManager;
   private constructor();
}
export class ExtensionContextAfterEvents {
   public readonly blockPaletteSelectedItemChange: BlockPaletteSelectedItemChangeAfterEventSignal;
   public readonly clipboardChange: ClipboardChangeAfterEventSignal;
   public readonly currentThemeChange: CurrentThemeChangeAfterEventSignal;
   public readonly currentThemeColorChange: CurrentThemeColorChangeAfterEventSignal;
   public readonly cursorPropertyChange: CursorPropertyChangeAfterEventSignal;
   public readonly modeChange: ModeChangeAfterEventSignal;
   public readonly SelectionChange: SelectionChangeAfterEventSignal;
   private constructor();
}
export class GraphicsSettings {
   public get(property: GraphicsSettingsProperty): (boolean | number | string | undefined);
   public getAll(): Record<string,boolean | number | string | undefined>;
   public set(property: GraphicsSettingsProperty, value: boolean | number | string): void;
   public setAll(properties: Record<string,boolean | number | string | undefined>): void;
   private constructor();
}
export class GuidePlaneManager {
   public allPlanesVisible: boolean;
   public addPlane(origin: server.Vector3, normal: server.Vector3, visible: boolean, outlineColor: server.RGBA, fillColor: server.RGBA): string;
   public addTransientPlane(origin: server.Vector3, normal: server.Vector3): string;
   public getPlane(planeId: string): (GuidePlane | undefined);
   public getPlanes(): Array<GuidePlane>;
   public removePlane(planeId: string): void;
   public setPlaneColors(planeId: string, outlineColor: server.RGBA, fillColor: server.RGBA): void;
   public setPlaneNormal(planeId: string, normal: server.Vector3): void;
   public setPlaneOrigin(planeId: string, origin: server.Vector3): void;
   public setPlaneVisibility(planeId: string, visible: boolean): void;
   private constructor();
}
export class IBlockPaletteItem {
   public getBlock(): (server.BlockType | undefined);
   public getDisplayName(): (string | undefined);
   public getType(): BlockPaletteItemType;
   public setBlock(block: server.BlockPermutation | server.BlockType | string): void;
   private constructor();
}
export class Logger {
   public debug(message: LocalizationEntry | string, properties?: LogProperties): void;
   public error(message: LocalizationEntry | string, properties?: LogProperties): void;
   public info(message: LocalizationEntry | string, properties?: LogProperties): void;
   public warning(message: LocalizationEntry | string, properties?: LogProperties): void;
   private constructor();
}
//@ts-ignore
export class ManifestTaskPromise extends TaskPromiseBase {
   public readonly promise: Promise<BlockUtilityManifest>;
   private constructor();
}
export class MinecraftEditor {
   public readonly afterEvents: ProjectAfterEvents;
   public readonly constants: EditorConstants;
   public readonly log: Logger;
   public readonly simulation: SimulationState;
   public readonly worldGeneratorType?: WorldGeneratorType;
   private constructor();
}
export class MinimapItem {
   public readonly freeCenter: server.VectorXZ;
   public readonly id: string;
   public readonly isActive: boolean;
   public readonly yLevel: number;
   public addCustomMarker(iconIdentifier: string, data: Array<MinimapMarkerData>, dimensionId: string): void;
   public addLocationMarker(data: Array<MinimapMarkerData>, dimensionId: string): void;
   public addMultiplayerMarker(): void;
   public getMarkerTypes(): Array<MinimapMarkerType>;
   public getPlayerColor(playerId: string): server.RGBA;
   public hasCustomGroup(iconIdentifier: string): boolean;
   public hasMarkerOfType(type: MinimapMarkerType): boolean;
   public removeAllCustomMarkers(dimensionId: string): void;
   public removeCustomMarker(iconIdentifier: string, dimensionId: string): void;
   public removeLocationMarker(dimensionId: string): void;
   public removeMultiplayerMarker(): void;
   public setActive(active: boolean): void;
   public setFreeCenter(center: server.VectorXZ): void;
   public setSize(mapWidth: number, mapHeight: number): void;
   public setTrackingMode(mode: MinimapTrackingMode): void;
   public setViewType(viewType: MinimapViewType): void;
   public setYLevel(yLevel: number): void;
   private constructor();
}
export class MinimapManager {
   public createMinimap(viewType: MinimapViewType, mapWidth: number, mapHeight: number, options?: MinimapCreateOptions): MinimapItem;
   public destroyMinimap(minimapId: string): void;
   public getAllMinimapIds(): Array<string>;
   public getMinimap(minimapId: string): MinimapItem;
   public setVanillaBiomeColorMap(minimapId: string, colorMap: Record<string,server.RGB>): void;
   public updateVanillaColorMap(minimapId: string, biomeType: server.BiomeType, color: server.RGB): void;
   private constructor();
}
export class ModeChangeAfterEvent {
   public readonly mode: EditorMode;
   private constructor();
}
export class ModeChangeAfterEventSignal {
   public subscribe(callback: (arg0: ModeChangeAfterEvent)=>void): (arg0: ModeChangeAfterEvent)=>void;
   public unsubscribe(callback: (arg0: ModeChangeAfterEvent)=>void): void;
   private constructor();
}
//@ts-ignore
export class NumberTaskPromise extends TaskPromiseBase {
   public readonly promise: Promise<number>;
   private constructor();
}
export class PendingTransaction {
   public addEntityOperation(entity: server.Entity, type: EntityOperationType): boolean;
   public addUserDefinedOperation(transactionHandler: UserDefinedTransactionOperationHandler, prevData: string, currentData: string, operationName?: string): void;
   public addVolumeListOperation(operationHandler: VolumeListTransactionOperationHandler, previous: Array<RelativeVolumeListBlockVolume>, current: Array<RelativeVolumeListBlockVolume>): void;
   public commitTrackedChanges(): number;
   public discard(): void;
   public discardTrackedChanges(): number;
   public isValid(): boolean;
   public submit(transactionHandler?: TransactionHandler): void;
   public trackBlockChangeArea(from: server.Vector3, to: server.Vector3): boolean;
   public trackBlockChangeList(locations: Array<server.Vector3>): boolean;
   public trackBlockChangeVolume(blockVolume: server.BlockVolumeBase): boolean;
   private constructor();
}
//@ts-ignore
export class ProbabilityBlockPaletteItem extends IBlockPaletteItem {
   public addBlock(block: server.BlockPermutation | server.BlockType | string, weight: number): void;
   public constructor(displayName?: string);
   public getBlocks(): Array<WeightedBlock>;
   public removeBlockAt(index: number): void;
}
export class ProjectAfterEvents {
   public readonly simulationStateChange: SimulationStateChangeAfterEventSignal;
   private constructor();
}
//@ts-ignore
export class RelativeVolumeListBlockVolume extends server.BlockVolumeBase {
   public readonly isEmpty: boolean;
   public origin?: server.Vector3;
   public readonly volumeCount: number;
   public add(toAdd: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   public clear(): void;
   public clone(): RelativeVolumeListBlockVolume;
   public constructor(origin?: server.Vector3);
   public getVolumeList(): Array<server.BlockVolume>;
   public hasAdjacent(location: server.Vector3, normalizedOffset: server.Vector3): boolean;
   public moveTo(location: server.Vector3): void;
   public remove(toRemove: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   public set(toSet: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   public translate(offset: server.Vector3): void;
}
export class SelectionChangeAfterEventSignal {
   public subscribe(callback: (arg0: SelectionEventAfterEvent)=>void): (arg0: SelectionEventAfterEvent)=>void;
   public unsubscribe(callback: (arg0: SelectionEventAfterEvent)=>void): void;
   private constructor();
}
export class SelectionContainerBase {
   private constructor();
}
//@ts-ignore
export class SelectionContainerEntity extends SelectionContainerBase {
   private constructor();
}
//@ts-ignore
export class SelectionContainerVolume extends SelectionContainerBase {
   public readonly isEmpty: boolean;
   public readonly volumeCount: number;
   public add(volume: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   public clear(): void;
   public get(): RelativeVolumeListBlockVolume;
   public getBoundingBox(): server.BlockBoundingBox;
   public moveTo(location: server.Vector3): void;
   public remove(volume: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   public set(volume: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   public translate(offset: server.Vector3): void;
   private constructor();
}
export class SelectionContainerVolumeEvent {
   public readonly type: SelectionVolumeEventType;
   private constructor();
}
export class SelectionEventAfterEvent {
   public readonly volumeEventData?: SelectionContainerVolumeEvent;
   private constructor();
}
export class SelectionManager {
   public readonly entity: SelectionContainerEntity;
   public readonly volume: SelectionContainerVolume;
   public deselectBlocks(blockIdentifier: string): Promise<number>;
   public generateManifest(): Promise<SelectionManifestData>;
   public getCurrentManifest(): (SelectionManifestData | undefined);
   public replaceBlocks(fromBlockIdentifier: string, toBlockIdentifier: string): Promise<number>;
   private constructor();
}
export class SettingsManager {
   public readonly audio: AudioSettings;
   public readonly graphics: GraphicsSettings;
   public readonly speed: SpeedSettings;
   public readonly theme: ThemeSettings;
   private constructor();
}
//@ts-ignore
export class SimpleBlockPaletteItem extends IBlockPaletteItem {
   public constructor(displayName?: string);
}
export class SimulationState {
   public isPaused(): boolean;
   public setPaused(isPaused: boolean): void;
   private constructor();
}
export class SimulationStateAfterEvent {
   public readonly paused: boolean;
   private constructor();
}
export class SimulationStateChangeAfterEventSignal {
   public subscribe(callback: (arg0: SimulationStateAfterEvent)=>void): (arg0: SimulationStateAfterEvent)=>void;
   public unsubscribe(callback: (arg0: SimulationStateAfterEvent)=>void): void;
   private constructor();
}
export class SpeedSettings {
   public get(property: SpeedSettingsProperty): (number | undefined);
   public getAll(): Record<string,number | undefined>;
   public set(property: SpeedSettingsProperty, value: number): void;
   public setAll(properties: Record<string,number | undefined>): void;
   private constructor();
}
export class TaskPromiseBase {
   public readonly cancelled: boolean;
   public readonly progress: number;
   public cancel(): void;
   private constructor();
}
export class ThemeSettings {
   public addNewTheme(id: string, name?: string, sourceThemeId?: string): void;
   public canThemeBeModified(id: string): boolean;
   public deleteTheme(id: string): void;
   public getCurrentTheme(): string;
   public getThemeColors(id: string): (Record<string,server.RGBA> | undefined);
   public getThemeIdList(): Array<string>;
   public getThemeName(id: string): string;
   public resolveColorKey(key: ThemeSettingsColorKey): server.RGBA;
   public setCurrentTheme(id: string): void;
   public setThemeName(id: string, name: string): void;
   public updateThemeColor(id: string, key: ThemeSettingsColorKey, newColor: server.RGBA): void;
   private constructor();
}
export class TransactionEvent {
   public readonly error?: unknown;
   public readonly isUndo: boolean;
   public readonly state: TransactionProcessState;
   private constructor();
}
export class TransactionHandler {
   public readonly id: string;
   public addUserDefinedOperationHandler(payloadClosure: (arg0: string)=>void): UserDefinedTransactionOperationHandler;
   public addVolumeListOperationHandler(closure: (arg0: Array<RelativeVolumeListBlockVolume>)=>void): VolumeListTransactionOperationHandler;
   public isValid(): boolean;
   public unregister(): void;
   private constructor();
}
export class TransactionManager {
   public createPendingTransaction(name: string): PendingTransaction;
   public redo(): void;
   public redoSize(): number;
   public registerTransactionHandler(onEvent?: (arg0: TransactionEvent)=>void): TransactionHandler;
   public undo(): void;
   public undoSize(): number;
   private constructor();
}
export class TransactionOperationHandler {
   private constructor();
}
//@ts-ignore
export class UserDefinedTransactionOperationHandler extends TransactionOperationHandler {
   private constructor();
}
//@ts-ignore
export class VoidTaskPromise extends TaskPromiseBase {
   public readonly promise: Promise<undefined>;
   private constructor();
}
//@ts-ignore
export class VolumeListTransactionOperationHandler extends TransactionOperationHandler {
   private constructor();
}
//@ts-ignore
export class VolumeTaskPromise extends TaskPromiseBase {
   public readonly promise: Promise<RelativeVolumeListBlockVolume>;
   private constructor();
}
export class Widget {
   public bindPositionToBlockCursor: boolean;
   public collisionOffset: server.Vector3;
   public collisionRadius: number;
   public collisionType: WidgetCollisionType;
   public dimensionId?: string;
   public readonly group: WidgetGroup;
   public ignoreEditorModeVisibilityOverride: boolean;
   public location: server.Vector3;
   public lockPositionToSurface: boolean;
   public readonly selectable: boolean;
   public selected: boolean;
   public showBoundingBox: boolean;
   public showCollisionRadius: boolean;
   public snapToBlockLocation: boolean;
   public visible: boolean;
   public readonly widgetName: string;
   public addBoundingBox(componentName: string, size: server.Vector3, options?: WidgetComponentBoundingBoxOptions): WidgetComponentBoundingBox;
   public addClipboardComponent(componentName: string, clipboardItem?: ClipboardItem | EditorStructure, options?: WidgetComponentClipboardOptions): WidgetComponentClipboard;
   public addEntityComponent(componentName: string, actorNameId: string, options?: WidgetComponentEntityOptions): WidgetComponentEntity;
   public addGizmoComponent(componentName: string, options?: WidgetComponentGizmoOptions): WidgetComponentGizmo;
   public addGridComponent(componentName: string, options?: WidgetComponentGridOptions): WidgetComponentGrid;
   public addGuideComponent(componentName: string, options?: WidgetComponentGuideOptions): WidgetComponentGuide;
   public addRenderPlaneComponent(componentName: string, options?: WidgetComponentRenderPlaneOptions): WidgetComponentRenderPlane;
   public addRenderPrimitiveComponent(componentName: string, primitiveType: WidgetComponentRenderPrimitiveTypeAxialSphere | WidgetComponentRenderPrimitiveTypeBox | WidgetComponentRenderPrimitiveTypeCone | WidgetComponentRenderPrimitiveTypeCuboid | WidgetComponentRenderPrimitiveTypeCylinder | WidgetComponentRenderPrimitiveTypeDisc | WidgetComponentRenderPrimitiveTypeEllipsoid | WidgetComponentRenderPrimitiveTypeLine | WidgetComponentRenderPrimitiveTypePyramid | WidgetComponentRenderPrimitiveTypeWireframeMesh, options?: WidgetComponentRenderPrimitiveOptions): WidgetComponentRenderPrimitive;
   public addSplineComponent(componentName: string, options?: WidgetComponentSplineOptions): WidgetComponentSpline;
   public addTextComponent(componentName: string, label: string, options?: WidgetComponentTextOptions): WidgetComponentText;
   public addVolumeOutline(componentName: string, volume?: server.BlockVolumeBase | RelativeVolumeListBlockVolume, options?: WidgetComponentVolumeOutlineOptions): WidgetComponentVolumeOutline;
   public delete(): void;
   public deleteComponent(componentOrName: string | WidgetComponentBase): void;
   public getComponent(componentName: string): WidgetComponentBase;
   public getComponents(): Array<WidgetComponentBase>;
   public setStateChangeEvent(eventFunction?: (arg0: WidgetStateChangeEventData)=>void): void;
   private constructor();
}
export class WidgetComponentBase {
   public readonly componentType: WidgetComponentType;
   public readonly location: server.Vector3;
   public lockToSurface: boolean;
   public readonly name: string;
   public offset: server.Vector3;
   public readonly valid: boolean;
   public visible: boolean;
   public readonly widget: Widget;
   public delete(): void;
   private constructor();
}
//@ts-ignore
export class WidgetComponentBoundingBox extends WidgetComponentBase {
   public boundsOffset: server.Vector3;
   public enableResizeHandles: Axis;
   public hullColor: server.RGBA;
   public mirror: server.StructureMirrorAxis;
   public normalizedOrigin: server.Vector3;
   public outlineColor: server.RGBA;
   public rotation: server.StructureRotation;
   public showWorldIntersections: boolean;
   public size: server.Vector3;
   public readonly transformedWorldVolume: server.BlockVolume;
   public visibleHull: boolean;
   public deactivateHandles(): void;
   public setStateChangeEvent(eventFunction?: (arg0: WidgetComponentBoundingBoxStateChangeEventParameters)=>void): void;
   private constructor();
}
export class WidgetComponentBoundingBoxStateChangeEventParameters {
   public readonly boundsOffset?: server.Vector3;
   public readonly boundsSize?: server.Vector3;
   public readonly component: WidgetComponentBoundingBox;
   public readonly eventType: WidgetGizmoEventType;
   public readonly widget: Widget;
   private constructor();
}
//@ts-ignore
export class WidgetComponentClipboard extends WidgetComponentBase {
   public clipboardOffset: server.Vector3;
   public highlightHullColor: server.RGBA;
   public highlightOutlineColor: server.RGBA;
   public hullColor: server.RGBA;
   public mirror: server.StructureMirrorAxis;
   public normalizedOrigin: server.Vector3;
   public outlineColor: server.RGBA;
   public rotation: server.StructureRotation;
   public showOutline: boolean;
   private constructor();
}
//@ts-ignore
export class WidgetComponentEntity extends WidgetComponentBase {
   public clickable: boolean;
   public playAnimation(animationName: string): void;
   private constructor();
}
//@ts-ignore
export class WidgetComponentGizmo extends WidgetComponentBase {
   public activated: boolean;
   public enabledAxes: Axis;
   public normalizedOffsetOverride?: server.Vector3;
   public readonly rotation: WidgetGizmoRotation;
   public scaleMode: WidgetGizmoScaleMode;
   public screenScale: number;
   public worldScale: number;
   public setStateChangeEvent(eventFunction?: (arg0: WidgetComponentGizmoStateChangeEventParameters)=>void): void;
   private constructor();
}
export class WidgetComponentGizmoStateChangeEventParameters {
   public readonly component: WidgetComponentGizmo;
   public readonly eventType?: WidgetGizmoEventType;
   public readonly widget: Widget;
   private constructor();
}
//@ts-ignore
export class WidgetComponentGrid extends WidgetComponentBase {
   public gridColor: server.RGBA;
   public gridCount: server.Vector2;
   public gridSize: server.Vector2;
   public plane: Plane;
   private constructor();
}
//@ts-ignore
export class WidgetComponentGuide extends WidgetComponentBase {
   private constructor();
}
//@ts-ignore
export class WidgetComponentRenderPlane extends WidgetComponentBase {
   public fillColor: server.RGBA;
   public gridResolution: RenderPlaneGridResolution;
   public maxSizeChunks: number;
   public normal: server.Vector3;
   public outlineColor: server.RGBA;
   private constructor();
}
//@ts-ignore
export class WidgetComponentRenderPrimitive extends WidgetComponentBase {
   public readonly primitiveType: PrimitiveType;
   public setPrimitive(primitive: WidgetComponentRenderPrimitiveTypeAxialSphere | WidgetComponentRenderPrimitiveTypeBox | WidgetComponentRenderPrimitiveTypeCone | WidgetComponentRenderPrimitiveTypeCuboid | WidgetComponentRenderPrimitiveTypeCylinder | WidgetComponentRenderPrimitiveTypeDisc | WidgetComponentRenderPrimitiveTypeEllipsoid | WidgetComponentRenderPrimitiveTypeLine | WidgetComponentRenderPrimitiveTypePyramid | WidgetComponentRenderPrimitiveTypeWireframeMesh): void;
   private constructor();
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeAxialSphere extends WidgetComponentRenderPrimitiveTypeBase {
   public center: server.Vector3;
   public color?: server.RGBA;
   public radius: number;
   public constructor(center: server.Vector3, radius: number, color?: server.RGBA);
}
export class WidgetComponentRenderPrimitiveTypeBase {
   public readonly primitiveType: PrimitiveType;
   public renderPriority: number;
   private constructor();
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeBox extends WidgetComponentRenderPrimitiveTypeBase {
   public center: server.Vector3;
   public color: server.RGBA;
   public size?: server.Vector3;
   public constructor(center: server.Vector3, color: server.RGBA, size?: server.Vector3);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeCone extends WidgetComponentRenderPrimitiveTypeBase {
   public alpha?: number;
   public center: server.Vector3;
   public color: server.RGBA;
   public height: number;
   public numSegments?: number;
   public radiusX: number;
   public radiusZ: number;
   public rotation?: server.Vector3;
   public constructor(center: server.Vector3, radiusX: number, radiusZ: number, height: number, color: server.RGBA, numSegments?: number, rotation?: server.Vector3, alpha?: number);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeCuboid extends WidgetComponentRenderPrimitiveTypeBase {
   public alpha?: number;
   public center: server.Vector3;
   public color: server.RGBA;
   public lengthX: number;
   public lengthY: number;
   public lengthZ: number;
   public rotation?: server.Vector3;
   public constructor(center: server.Vector3, lengthX: number, lengthY: number, lengthZ: number, color: server.RGBA, rotation?: server.Vector3, alpha?: number);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeCylinder extends WidgetComponentRenderPrimitiveTypeBase {
   public alpha?: number;
   public center: server.Vector3;
   public color: server.RGBA;
   public height: number;
   public radiusX: number;
   public radiusZ: number;
   public rotation?: server.Vector3;
   public constructor(center: server.Vector3, radiusX: number, radiusZ: number, height: number, color: server.RGBA, rotation?: server.Vector3, alpha?: number);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeDisc extends WidgetComponentRenderPrimitiveTypeBase {
   public center: server.Vector3;
   public color: server.RGBA;
   public radius: number;
   public constructor(center: server.Vector3, radius: number, color: server.RGBA);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeEllipsoid extends WidgetComponentRenderPrimitiveTypeBase {
   public alpha?: number;
   public center: server.Vector3;
   public color: server.RGBA;
   public radii: server.Vector3;
   public rotation?: server.Vector3;
   public constructor(center: server.Vector3, radii: server.Vector3, color: server.RGBA, rotation?: server.Vector3, alpha?: number);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeLine extends WidgetComponentRenderPrimitiveTypeBase {
   public color: server.RGBA;
   public end: server.Vector3;
   public start: server.Vector3;
   public constructor(start: server.Vector3, end: server.Vector3, color: server.RGBA);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypePyramid extends WidgetComponentRenderPrimitiveTypeBase {
   public alpha?: number;
   public center: server.Vector3;
   public color: server.RGBA;
   public height: number;
   public rotation?: server.Vector3;
   public widthX: number;
   public widthZ?: number;
   public constructor(center: server.Vector3, widthX: number, height: number, color: server.RGBA, widthZ?: number, rotation?: server.Vector3, alpha?: number);
}
//@ts-ignore
export class WidgetComponentRenderPrimitiveTypeWireframeMesh extends WidgetComponentRenderPrimitiveTypeBase {
   public alpha?: number;
   public center: server.Vector3;
   public color: server.RGBA;
   public meshId: string;
   public rotation?: server.Vector3;
   public scale?: server.Vector3;
   public constructor(center: server.Vector3, meshId: string, color: server.RGBA, options?: WireframeMeshOptions);
}
//@ts-ignore
export class WidgetComponentSpline extends WidgetComponentBase {
   public splineType: SplineType;
   public getControlPoints(): Array<Widget>;
   public getInterpolatedPoints(maxPointsPerControlSegment?: number): Array<server.Vector3>;
   public setControlPoints(widgetList: Array<Widget>): void;
   private constructor();
}
//@ts-ignore
export class WidgetComponentText extends WidgetComponentBase {
   public color: server.RGBA;
   public label: string;
   private constructor();
}
//@ts-ignore
export class WidgetComponentVolumeOutline extends WidgetComponentBase {
   public highlightHullColor: server.RGBA;
   public highlightOutlineColor: server.RGBA;
   public hullColor: server.RGBA;
   public mirror: server.StructureMirrorAxis;
   public normalizedOrigin: server.Vector3;
   public outlineColor: server.RGBA;
   public rotation: server.StructureRotation;
   public showHighlightOutline: boolean;
   public showOutline: boolean;
   public readonly transformedWorldVolume: server.BlockVolume;
   public volumeOffset: server.Vector3;
   public getVolume(): (RelativeVolumeListBlockVolume | undefined);
   public setVolume(volumeToSet?: Array<server.Vector3> | server.BlockVolume | server.BlockVolumeBase | RelativeVolumeListBlockVolume | server.Vector3): void;
   private constructor();
}
export class WidgetGizmoRotation {
   public preferredRingRadius: number;
   public rotationAxes: Axis;
   public rotationOriginOffset: server.Vector3;
   public visualStepDegrees: number;
   public setStateChangeEvent(eventFunction?: (arg0: WidgetGizmoRotationEvent)=>void): void;
   private constructor();
}
export class WidgetGizmoRotationEvent {
   public readonly axis: Axis;
   public readonly component: WidgetComponentGizmo;
   public readonly deltaDegrees: number;
   public readonly eventType: WidgetGizmoRotationEventType;
   public readonly totalDegrees: number;
   public readonly widget: Widget;
   private constructor();
}
export class WidgetGroup {
   public readonly selectedWidgetCount: number;
   public visible: boolean;
   public visibleBounds: boolean;
   public createWidget(location: server.Vector3, options?: WidgetCreateOptions): Widget;
   public delete(): void;
   public deleteWidget(widgetToDelete: Widget): void;
   public deselectAllWidgets(): void;
   public selectAllWidgets(): void;
   private constructor();
}
export class WidgetManager {
   public createGroup(options?: WidgetGroupCreateOptions): WidgetGroup;
   public deleteGroup(groupToDelete: WidgetGroup): void;
   private constructor();
}
export class WidgetMouseButtonEventData {
   public readonly action: WidgetMouseButtonActionType;
   public readonly altPressed: boolean;
   public readonly controlPressed: boolean;
   public readonly shiftPressed: boolean;
   private constructor();
}
export class WidgetStateChangeEventData {
   public readonly group: WidgetGroup;
   public readonly location?: server.Vector3;
   public readonly mouseEvent?: WidgetMouseButtonEventData;
   public readonly selected?: boolean;
   public readonly visible?: boolean;
   public readonly widget: Widget;
   private constructor();
}

export const isInternal = true;

export const editor: MinecraftEditor;


//@ts-ignore
export class InvalidWidgetComponentError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidWidgetError extends Error {
   private constructor();
}
//@ts-ignore
export class InvalidWidgetGroupError extends Error {
   private constructor();
}
//@ts-ignore
export class TaskCancelledError extends Error {
   private constructor();
}
//@ts-ignore
export class TransactionManagerNoChangesError extends Error {
   private constructor();
}