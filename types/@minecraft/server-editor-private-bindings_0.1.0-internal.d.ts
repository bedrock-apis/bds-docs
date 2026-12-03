import * as server_editor from "@minecraft/server-editor-bindings";
import * as common from "@minecraft/common";
import * as server from "@minecraft/server";

export enum AnnotationAnchorOrientation {
   BottomCenter = 7,
   BottomLeft = 6,
   BottomRight = 8,
   Center = 4,
   CenterLeft = 3,
   CenterRight = 5,
   TopCenter = 1,
   TopLeft = 0,
   TopRight = 2,
}
export enum AnnotationFacing {
   Camera = 0,
   Manual = 1,
}
export enum AnnotationInteractionMode {
   Drawing = 1,
   Erasing = 2,
   None = 0,
}
export enum AnnotationNoteType {
   Csv = "Csv",
   Text = "Text",
}
export enum AnnotationTransactionPayloadType {
   Everything = 0,
   Location = 1,
   Tags = 3,
   Visibility = 2,
}
export enum AnnotationType {
   CommentEntity = 4,
   Drawing = 1,
   Invalid = 0,
   Text = 3,
}
export enum EditorRealmsServiceAvailability {
   DedicatedServer = 2,
   NoRealmsSubscription = 1,
   NotLoggedIn = 0,
   NotServerHost = 3,
   Success = 4,
   Unknown = 5,
}
export enum ExportProgressStep {
   BakingLayouts = 2,
   ExportingWorld = 3,
   Finishing = 5,
   RemovingBakedLayouts = 4,
   RemovingLeftoverLayouts = 1,
   Starting = 0,
}
export enum ExportResult {
   EditorSystemFailure = 7,
   ExportCancelled = 8,
   FileArchiverFetchFailed = 2,
   LevelFetchFailed = 1,
   PlayerNotFound = 4,
   ProjectConverterFetchFailed = 3,
   ValidWorldExport = 0,
   WorldExportBusy = 6,
   WorldExportFailed = 5,
}
export enum FeatureFlagCategory {
   Client = 1,
   Server = 0,
}
export enum FilePickerError {
   AccessDenied = "access-denied",
   Busy = "file-selector-busy",
   Cancelled = "cancelled",
   FileTooLarge = "file-too-large",
}
export enum FloodOperation {
   Lower = 2,
   None = 0,
   Raise = 1,
}
export enum GeneralInputBindingPriority {
   ApplyFlood = 8,
   Clear = 6,
   Copy = 3,
   Cut = 2,
   Delete = 5,
   Fill = 7,
   OpenChatWindow = 9,
   Paste = 4,
   Redo = 1,
   Reload = 10,
   ShowGameMenu = 11,
   ShowLogPanel = 13,
   ToggleMode = 12,
   Undo = 0,
}
export enum JigsawJointType {
   Aligned = 1,
   Rollable = 0,
}
export enum JigsawJsonType {
   Processor = 0,
   Structure = 1,
   StructureSet = 2,
   TemplatePool = 3,
}
export enum MeshColorSourceKind {
   MaterialBaseColor = "material-base-color",
   VertexColor = "vertex-color",
}
export enum MeshLoadError {
   AccessDenied = "access-denied",
   EmptyFile = "empty-file",
   FileTooLarge = "file-too-large",
   InternalError = "internal-error",
   MeshNotFound = "mesh-not-found",
   MissingMaterials = "missing-materials",
   TooManyTriangles = "too-many-triangles",
   UnknownFormat = "unknown-format",
}
export enum MeshPlacementError {
   BatchedPlacementFailure = "batched-placement-failure",
   Cancelled = "cancelled",
   CommitInProgress = "commit-in-progress",
   GridAxisExceeded = "grid-axis-exceeded",
   GridVolumeExceeded = "grid-volume-exceeded",
   InvalidBlockType = "invalid-block-type",
   InvalidParameters = "invalid-parameters",
   NoBlocks = "no-blocks",
   NoTransaction = "no-transaction",
   PlayerUnavailable = "player-unavailable",
   VoxelizationTimeout = "voxelization-timeout",
}
export enum PersistenceGroupType {
   Local = 0,
   Replication = 1,
   Shared = 2,
}
export enum PersistenceScope {
   ClientGlobal = 1,
   ClientProject = 0,
   ServerGlobal = 3,
   ServerProject = 2,
}
export enum PlaytestSessionResult {
   Cancelled = 12,
   EditorSystemFailure = 7,
   InvalidLevelId = 8,
   InvalidSessionHandle = 1,
   OK = 0,
   PlayerNotFound = 9,
   ResponseTimeout = 10,
   SessionInfoNotFound = 2,
   TooManyPlayers = 3,
   UnspecifiedError = 11,
   UnsupportedScenario = 6,
   WorldExportBusy = 5,
   WorldExportFailed = 4,
}
export enum PrefabBakeActivity {
   Baking = 0,
   Restoring = 1,
}
export enum PrefabInstanceInteractionEventType {
   Clicked = "Clicked",
   Moved = "Moved",
   MoveRejected = "MoveRejected",
}
export enum PrefabSource {
   Global = "Global",
   Project = "Project",
   Unknown = "Unknown",
}
export enum ProjectRegionAvailabilityMode {
   Loaded = 0,
   Ticking = 1,
}
export enum RealmsServiceStatus {
   Exporting = 2,
   Fetching = 0,
   Idle = 1,
   Uploading = 3,
}
export enum RealmsWorldUploadResult {
   Cancelled = 7,
   EditorSystemFailure = 4,
   ExportWorldFailure = 2,
   Success = 1,
   Unknown = 0,
   UploadWorldFailure = 3,
   WorldNameNonCompliant = 6,
   WorldUploadBusy = 5,
}

export interface AnnotationSettings {
   name?: string;
   tags?: Array<string>;
   visible?: boolean;
}
export interface BindingCategoryInfo {
   label: string;
   order: number;
}
export interface BiomeFillOptions {
   biomeFilter?: server.BiomeFilter;
   includeContainedPositions?: boolean;
   includePositionsAbove?: boolean;
   includePositionsBelow?: boolean;
}
//@ts-ignore
export interface CommentEntityAnnotationSettings extends AnnotationSettings {
   anchorOrientation?: AnnotationAnchorOrientation;
   body?: string;
   bodyTextColor?: server.RGBA;
   bodyTextSize?: number;
   facing?: AnnotationFacing;
   rotation?: server.Vector3;
   showBody?: boolean;
   showTitle?: boolean;
   titleColor?: server.RGBA;
   titleTextSize?: number;
   widthLimit?: number;
}
export interface CustomBiomeConfig {
   name: string;
   replacements: Array<CustomBiomeReplacementConfig>;
   visualizationColor: server.RGB;
}
export interface CustomBiomeReplacementConfig {
   amount: number;
   biomeType?: server.BiomeType;
   frequency: number;
}
export interface CustomBiomeSourceConfig {
   seed?: number;
   userDefinedBiomes: Array<CustomBiomeConfig>;
}
export interface DataTransferCollectionNameData {
   nameStringId: string;
   uniqueId: string;
}
export interface DataTransferRequestDataOptions {
   identifier?: string;
   useSnapshot?: boolean;
}
export interface DataTransferSendDataOptions {
   identifier?: string;
   lockToBiome?: boolean;
}
//@ts-ignore
export interface DrawingAnnotationCreateSettings extends AnnotationSettings {
   notes?: string;
}
export interface DrawingAnnotationLineSegment {
   color: server.RGBA;
   lineWeight: number;
   points: Array<server.Vector3>;
}
export interface DrawingAnnotationLineSegmentSettings {
   color: server.RGBA;
   lineWeight: number;
}
export interface DrawingAnnotationSegmentSettings {
   color: server.RGBA;
   lineWeight: number;
}
//@ts-ignore
export interface DrawingAnnotationSettings extends AnnotationSettings {
   lineSegments: Array<DrawingAnnotationLineSegment>;
   notes?: string;
}
export interface EditorJigsawSection {
   bounds: server.BlockBoundingBox;
   offset: server.Vector3;
   rotation: server.StructureRotation;
   structureId: string;
}
export interface EditorRealmsWorld {
   id: string;
   isPro: boolean;
   name: string;
}
export interface EditorRealmsWorldSlot {
   id: number;
   name: string;
}
export interface EditorRegistryFile {
   fileJson: string;
   fileName: string;
}
export interface ExportProgress {
   completed: number;
   progress: number;
   secondsRemaining?: number;
   step: ExportProgressStep;
   total: number;
}
export interface ExtrudeInteractiveToolOptions {
   criteria: server_editor.BlockUtilityFloodMatchCriteria;
   customBlockList: Array<string>;
   faceSize: number;
   isShrink: boolean;
   layerCount: number;
   tolerance: number;
}
export interface FileSelectorOptions {
   defaultFileName?: string;
   extensions: Array<string>;
   maxFileSize: number;
   title?: string;
}
export interface FloodInteractiveToolOptions {
   allowTruncatedResult: boolean;
   applyLava: boolean;
   cliffDetection?: boolean;
   cliffDetectionDepth?: number;
   currentLevel: number;
   selectionVolume?: server.BlockVolumeBase;
}
export interface InputBindingInfo {
   actionId?: string;
   bindingCategory?: string;
   bindingPriority?: number;
   canRebind: boolean;
   label?: string;
   tooltip?: string;
}
export interface JigsawBlockData {
   finalBlock: string;
   jointType: JigsawJointType;
   jointTypeVisible: boolean;
   name: string;
   placementPriority: number;
   selectionPriority: number;
   target: string;
   targetPool: string;
}
export interface MeshColorEntry {
   color: server.RGBA;
   id: string;
   suggestedBlockType: string;
   weight: number;
}
export interface MeshColorSource {
   colors: Array<MeshColorEntry>;
   displayName: string;
   id: string;
   kind: MeshColorSourceKind;
}
export interface MeshInfo {
   colorSources: Array<MeshColorSource>;
   id: string;
   length: number;
   maxBounds: server.Vector3;
   minBounds: server.Vector3;
   name: string;
   triangleCount: number;
}
export interface MeshLoadOptions {
   maxTriangleCount?: number;
}
export interface MeshPlacementBlockMapping {
   blockType: string;
   colorEntryId: string;
}
export interface MeshPlacementOptions {
   blockType: string;
   colorBlockMappings?: Array<MeshPlacementBlockMapping>;
   location: server.Vector3;
   requestId?: string;
   rotation: server.Vector3;
   rotationPivot?: server.Vector3;
   scaleFactor: number;
}
export interface MeshPlacementResult {
   blockCount: number;
   errorMessage: string;
   requestId: string;
}
export interface PersistenceGroupCreationOptions {
   groupType?: PersistenceGroupType;
   scope: PersistenceScope;
   version?: number;
}
export interface PersistenceQueryGroupOptions {
   namespace?: string;
   namespacedName?: string;
   scope?: PersistenceScope;
   version?: number;
}
export interface PrefabBakeProgress {
   activity: PrefabBakeActivity;
   completed: number;
   progress: number;
   secondsRemaining?: number;
   total: number;
}
export interface PrefabBakeResult {
   baked: number;
   failed: number;
   skipped: number;
   total: number;
}
export interface PrefabInstanceInteractionEventClicked {
   altPressed: boolean;
   ctrlPressed: boolean;
   shiftPressed: boolean;
}
export interface PrefabInstanceInteractionEventMoved {
   location: server.Vector3;
}
export interface PrefabInstanceInteractionEventMoveRejected {
   attemptedLocation: server.Vector3;
   authoritativeLocation: server.Vector3;
   conflictingInstanceIds: Array<string>;
}
export interface PrefabPlacementValidation {
   bounds: PrefabTemplateInstanceBounds;
   conflictingInstanceIds: Array<string>;
   valid: boolean;
}
export interface PrefabServiceCreateTemplateOptions {
   description?: string;
   displayName?: string;
   notes?: string;
   tags?: Array<string>;
}
export interface PrefabTemplateAddStructureOptions {
   mirror?: server.StructureMirrorAxis;
   offset?: server.Vector3;
   rotation?: server.StructureRotation;
}
export interface PrefabTemplateCreateInstanceOptions {
   mirror?: server.StructureMirrorAxis;
   rotation?: server.StructureRotation;
}
export interface PrefabTemplateInstanceBounds {
   max: server.Vector3;
   min: server.Vector3;
}
export interface PrefabTemplateInstanceLocation {
   instance: PrefabTemplateInstance;
   location: server.Vector3;
}
export interface PrefabTemplateMetadata {
   creationTime: number;
   description: string;
   displayName: string;
   instanceReferenceCount: number;
   modifiedTime: number;
   name: string;
   notes: string;
   readOnly: boolean;
   source: PrefabSource;
   structureReferenceCount: number;
   tags: Array<string>;
   templateId: string;
}
export interface ProjectRegionExtents {
   x: common.NumberRange;
   z: common.NumberRange;
}
export interface ProjectRegionGlobalMetrics {
   availableChunkCount: number;
   availableUniqueChunkCount: number;
   chunkCount: number;
   loadedAvailableChunkCount: number;
   loadedChunkCount: number;
   loadedRegionCount: number;
   playerMetrics: Array<ProjectRegionPlayerMetrics>;
   regionCount: number;
   tickingAvailableChunkCount: number;
   tickingChunkCount: number;
   tickingRegionCount: number;
   uniqueChunkCount: number;
}
export interface ProjectRegionManagerChunkProcessingState {
   chunksProcessed: number;
   isCompleted: boolean;
}
export interface ProjectRegionOptions {
   availabilityMode?: ProjectRegionAvailabilityMode;
   extentX: common.NumberRange;
   extentZ: common.NumberRange;
}
export interface ProjectRegionPlayerMetrics {
   availableChunkCount: number;
   availableUniqueChunkCount: number;
   chunkCount: number;
   loadedAvailableChunkCount: number;
   loadedChunkCount: number;
   loadedRegionCount: number;
   playerId: string;
   playerName: string;
   regionCount: number;
   tickingAvailableChunkCount: number;
   tickingChunkCount: number;
   tickingRegionCount: number;
   uniqueChunkCount: number;
}
export interface SmartFillInteractiveToolOptions {
   limitToSelection: boolean;
   onlyFillExposedSurface: boolean;
   radius: number;
}
//@ts-ignore
export interface TextAnnotationSettings extends AnnotationSettings {
   anchorOrientation?: AnnotationAnchorOrientation;
   body?: string;
   bodyTextColor?: server.RGBA;
   bodyTextSize?: number;
   facing?: AnnotationFacing;
   rotation?: server.Vector3;
   showBody?: boolean;
   showTitle?: boolean;
   titleColor?: server.RGBA;
   titleTextSize?: number;
   widthLimit?: number;
}
export interface ValidateInstancePlacementOptions {
   excludedInstanceId?: string;
   options?: PrefabTemplateCreateInstanceOptions;
}
export interface ValidatePlacedInstanceBoundsOptions {
   options?: PrefabTemplateCreateInstanceOptions;
}

export class AnnotationDrawingInteractionSettings {
   public readonly mode: AnnotationInteractionMode;
   public readonly target?: string;
   public constructor(target?: string);
}
export class AnnotationDrawInteractionResult {
   public readonly annotationId: string;
   public readonly isCreation: boolean;
   public readonly isSuccess: boolean;
   private constructor();
}
export class AnnotationErasingInteractionSettings {
   public readonly mode: AnnotationInteractionMode;
   public readonly target?: string;
   public constructor(target?: string);
}
export class AnnotationInstance {
   public readonly isLocked: boolean;
   public readonly isValid: boolean;
   public readonly metadata: AnnotationMetadata;
   private constructor();
}
export class AnnotationManager {
   public acquireAnnotationLock(id: string, lockId?: string): void;
   public beginDrawingInteraction(targetOrCreateSettings: DrawingAnnotationCreateSettings | string, startPosition: server.Vector3, callback: (arg0: AnnotationDrawInteractionResult)=>void, segmentSettings: DrawingAnnotationSegmentSettings): number;
   public cancelDrawingStroke(): void;
   public createCommentEntityAnnotation(dimension: server.Dimension, location: server.Vector3, settings?: CommentEntityAnnotationSettings): (AnnotationMetadata | undefined);
   public createTextAnnotation(dimension: server.Dimension, location: server.Vector3, settings?: TextAnnotationSettings): (AnnotationMetadata | undefined);
   public deleteAnnotation(id: string): boolean;
   public deleteAnnotations(ids: Array<string>): boolean;
   public endDrawingInteraction(requestId: number): void;
   public exportAnnotationNotes(ids: Array<string>, file: SaveFileHandle, format: AnnotationNoteType): Promise<void>;
   public getAllMetadata(): Array<AnnotationMetadata>;
   public getInstance(id: string): (AnnotationInstance | undefined);
   public getInteractionMode(): AnnotationInteractionMode;
   public getMetadata(id: string): (AnnotationMetadata | undefined);
   public getPlayerVisibleAnnotations(): Array<string>;
   public hasInstance(id: string): boolean;
   public isAnnotationLocked(id: string): boolean;
   public isAnnotationLockedByMe(id: string): boolean;
   public isAnnotationVisible(id: string): boolean;
   public leaseInstance(id: string): Promise<LeasedAnnotationInstance>;
   public releaseAnnotationLock(id: string, lockId?: string): boolean;
   public setDrawingDistanceScalingEnabled(enabled: boolean): void;
   public setInteractionSettings(settings?: AnnotationDrawingInteractionSettings | AnnotationErasingInteractionSettings): void;
   public setShowAnnotations(showAnnotations: boolean): void;
   private constructor();
}
export class AnnotationMetadata {
   public readonly creationDate: number;
   public readonly dimension: string;
   public readonly id: string;
   public readonly isLocked: boolean;
   public readonly isValid: boolean;
   public readonly location: server.Vector3;
   public readonly name: string;
   public readonly tags: Array<string>;
   public readonly type: AnnotationType;
   public readonly visible: boolean;
   public setLocation(location: server.Vector3): void;
   public setName(name: string): void;
   public setTags(tags: Array<string>): void;
   public setVisible(visible: boolean): void;
   private constructor();
}
export class AnnotationTransactionOperation {
   public constructor(annotationManager: AnnotationManager, pendingTransaction: server_editor.PendingTransaction);
   public trackAnnotationChange(payload: AnnotationTransactionPayloadType, annotationIds?: Array<string>): boolean;
}
export class ClientFilesystem {
   public chooseFile(options: FileSelectorOptions): Promise<string>;
   public chooseSaveFile(options: FileSelectorOptions): Promise<SaveFileHandle>;
   private constructor();
}
export class ClientInteractiveTools {
   public activateExtrude(options: ExtrudeInteractiveToolOptions): Promise<void>;
   public activateFlood(targetLocation: server.Vector3, options: FloodInteractiveToolOptions): Promise<void>;
   public activateSmartFill(options: SmartFillInteractiveToolOptions): Promise<void>;
   public applyExtrude(result: ExtrudeInteractiveToolResult): Promise<void>;
   public commitExtrude(target: server.Vector3, face: number): Promise<ExtrudeInteractiveToolResult>;
   public commitSmartFill(target: server.Vector3, face: number): Promise<server_editor.RelativeVolumeListBlockVolume>;
   public deactivate(): Promise<void>;
   public resume(): Promise<void>;
   public supportsExtrude(): Promise<boolean>;
   public supportsFlood(): Promise<boolean>;
   public supportsSmartFill(): Promise<boolean>;
   public updateExtrude(options: ExtrudeInteractiveToolOptions): Promise<void>;
   public updateFlood(targetLocation: server.Vector3, options: FloodInteractiveToolOptions): Promise<void>;
   public updateSmartFill(options: SmartFillInteractiveToolOptions): Promise<void>;
   private constructor();
}
//@ts-ignore
export class CommentEntityAnnotationInstance extends AnnotationInstance {
   public anchorOrientation: AnnotationAnchorOrientation;
   public body: string;
   public bodyTextColor: server.RGBA;
   public bodyTextSize: number;
   public facing: AnnotationFacing;
   public rotation?: server.Vector3;
   public showBody: boolean;
   public showTitle: boolean;
   public titleColor: server.RGBA;
   public titleTextSize: number;
   public widthLimit: number;
   private constructor();
}
export class CustomBiomeSource {
   public readonly id: string;
   public destroy(): void;
   public getBiomeAt(pos: server.Vector3): server.BiomeType;
   public recalculateBiomes(newBiomes: Array<CustomBiomeConfig>): void;
   public updateColor(biomeName: string, color: server.RGBA): void;
   private constructor();
}
export class CustomDimensionManager {
   public addDimension(dimensionName: string): void;
   public getCustomDimensionIds(): Array<string>;
   public removeDimension(dimensionName: string): void;
   private constructor();
}
export class DataStore {
   public readonly actionBarContainer: DataStoreActionBarContainer;
   public readonly actionContainer: DataStoreActionContainer;
   public readonly afterEvents: DataStoreAfterEvents;
   public readonly contentBadgeContainer: DataStoreContentBadgeContainer;
   public readonly menuContainer: DataStoreMenuContainer;
   public readonly modalToolContainer: DataStoreModalToolContainer;
   public readonly paneContainer: DataStorePaneContainer;
   public readonly statusBarContainer: DataStoreStatusBarContainer;
   public sendNetworkEvent(dataTag: string, payload: string): void;
   public sendNotificationEvent(dataTag: string, payload: string): void;
   private constructor();
}
export class DataStoreActionBarContainer {
   public getItemPayload(id: string): string;
   public getItemProperty(id: string, property: string): (boolean | number | string | undefined);
   public hasItemPayload(id: string): boolean;
   public hasItemProperty(id: string, property: string): boolean;
   public registerItem(id: string, payload: string): void;
   public unregisterItem(id: string): void;
   public updateRegisteredItem(id: string, payload: string): void;
   public updateRegisteredItemProperty(id: string, payload: string, property: string): void;
   private constructor();
}
export class DataStoreActionContainer {
   public bindActionToControl(controlId: string, actionPayload: string): void;
   public removeActionFromControl(controlId: string, actionPayload?: string): void;
   private constructor();
}
export class DataStoreAfterEvents {
   public readonly payloadReceived: DataStorePayloadAfterEventSignal;
   private constructor();
}
export class DataStoreContentBadgeContainer {
   public registerBadge(id: string, iteration: number): void;
   public unregisterBadge(id: string): void;
   private constructor();
}
export class DataStoreMenuContainer {
   public createItem(id: string, payload: string): void;
   public destroyItem(id: string): void;
   public getPayload(id: string): string;
   public getProperty(id: string, property: string): (boolean | number | string | undefined);
   public hasPayload(id: string): boolean;
   public hasProperty(id: string, property: string): boolean;
   public updateItem(id: string, payload: string): void;
   private constructor();
}
export class DataStoreModalToolActivationChangedEvent {
   public readonly isActive: boolean;
   public readonly toolId?: string;
   private constructor();
}
export class DataStoreModalToolActivationChangedEventSignal {
   public subscribe(callback: (arg0: DataStoreModalToolActivationChangedEvent)=>void): (arg0: DataStoreModalToolActivationChangedEvent)=>void;
   public unsubscribe(callback: (arg0: DataStoreModalToolActivationChangedEvent)=>void): void;
   private constructor();
}
export class DataStoreModalToolChangeRequestedEvent {
   public cancel: boolean;
   public readonly nextToolId?: string;
   public readonly previousToolId?: string;
   private constructor();
}
export class DataStoreModalToolChangeRequestedEventSignal {
   public subscribe(callback: (arg0: DataStoreModalToolChangeRequestedEvent)=>void): (arg0: DataStoreModalToolChangeRequestedEvent)=>void;
   public unsubscribe(callback: (arg0: DataStoreModalToolChangeRequestedEvent)=>void): void;
   private constructor();
}
export class DataStoreModalToolContainer {
   public readonly toolActivationChanged: DataStoreModalToolActivationChangedEventSignal;
   public readonly toolChangeRequested: DataStoreModalToolChangeRequestedEventSignal;
   public getSelectedTool(): (string | undefined);
   public getSortOrder(groupId: string): (Array<string> | undefined);
   public getToolPayload(id: string): string;
   public getToolProperty(id: string, property: string): (boolean | number | string | undefined);
   public hasToolPayload(id: string): boolean;
   public hasToolProperty(id: string, property: string): boolean;
   public registerTool(id: string, payload: string): void;
   public unregisterTool(id: string): void;
   public updateRegisteredTool(id: string, payload: string): void;
   public updateRegisteredToolProperty(id: string, payload: string, property: string): void;
   public updateSelectedTool(toolId?: string): void;
   public updateSortOrder(groupId: string, sortOrder?: Array<string>): void;
   private constructor();
}
export class DataStorePaneContainer {
   public createPane(id: string): void;
   public destroyPane(id: string): void;
   private constructor();
}
export class DataStorePayloadAfterEvent {
   public readonly dataTag: string;
   public readonly payload: string;
   private constructor();
}
export class DataStorePayloadAfterEventSignal {
   public subscribe(callback: (arg0: DataStorePayloadAfterEvent)=>void): (arg0: DataStorePayloadAfterEvent)=>void;
   public unsubscribe(callback: (arg0: DataStorePayloadAfterEvent)=>void): void;
   private constructor();
}
export class DataStoreStatusBarContainer {
   public getItemPayload(id: string): string;
   public getItemProperty(id: string, property: string): (boolean | number | string | undefined);
   public hasItemPayload(id: string): boolean;
   public hasItemProperty(id: string, property: string): boolean;
   public registerItem(id: string, payload: string): void;
   public unregisterItem(id: string): void;
   public updateRegisteredItem(id: string, payload: string): void;
   public updateRegisteredItemProperty(id: string, payload: string, property: string): void;
   private constructor();
}
export class DataTransferBiomeConfigData {
   public readonly atmospheric: string;
   public readonly colorGrading: string;
   public readonly cubemap: string;
   public readonly identifier: string;
   public readonly lightingGroup: string;
   public readonly water: string;
   private constructor();
}
export class DataTransferCreateSettingResponse {
   public readonly message: string;
   public readonly success: boolean;
   private constructor();
}
export class DataTransferExportConfigsResponse {
   public readonly message?: string;
   public readonly packPath: string;
   public readonly success: boolean;
   private constructor();
}
export class DataTransferManager {
   public readonly isDeferredExperimentEnabled: boolean;
   public changeBiomeMapping(biomeIdentifier: string, collectionUniqueId: string, identifier: string): void;
   public closeSession(collectionUniqueId: string): void;
   public createSetting(collectionUniqueId: string, identifier: string, jsonData: string, lockToBiome: boolean): Promise<DataTransferCreateSettingResponse>;
   public exportAllConfigsToPack(packName: string): Promise<DataTransferExportConfigsResponse>;
   public getRegisteredAccessors(): Array<DataTransferCollectionNameData>;
   public openSession(collectionUniqueId: string): void;
   public requestBiomeConfig(biomeIdentifier: string): Promise<DataTransferBiomeConfigData>;
   public requestData(collectionUniqueId: string, options?: DataTransferRequestDataOptions): Promise<DataTransferRequestResponse>;
   public requestDefaultBiomeConfig(biomeIdentifier: string): Promise<DataTransferBiomeConfigData>;
   public requestIdentifiers(collectionUniqueId: string): Promise<DataTransferRequestIdentifiersResponse>;
   public sendData(collectionUniqueId: string, jsonData: string, options?: DataTransferSendDataOptions): void;
   public sendDataToClipboard(jsonData: string): void;
   private constructor();
}
export class DataTransferRequestIdentifiersResponse {
   public readonly identifiers: Array<string>;
   public readonly lockedToBiome: boolean;
   private constructor();
}
export class DataTransferRequestResponse {
   public readonly collectionName: string;
   public readonly data: string;
   public readonly schema: string;
   private constructor();
}
//@ts-ignore
export class DrawingAnnotationInstance extends AnnotationInstance {
   public readonly lineSegments: Array<DrawingAnnotationLineSegment>;
   public notes: string;
   public addLineSegment(segment: DrawingAnnotationLineSegment): boolean;
   public getBlockBounds(): (server.BlockBoundingBox | undefined);
   public removeLineSegment(segmentIndex: number): boolean;
   public updateLineSegment(segmentIndex: number, settings: DrawingAnnotationLineSegmentSettings): boolean;
   private constructor();
}
export class ExportManager {
   public beginExportProject(options: server_editor.GameOptions, bakeLayouts?: boolean): Promise<ExportResult>;
   public cancelExportProject(): boolean;
   public canExportProject(): boolean;
   public getExportProgress(): (ExportProgress | undefined);
   public getGameOptions(useDefault?: boolean): server_editor.GameOptions;
   public getGameVersion(): string;
   private constructor();
}
export class ExtrudeInteractiveToolResult {
   public readonly affectedVolume: server_editor.RelativeVolumeListBlockVolume;
   private constructor();
}
export class FeatureFlagManager {
   public readonly isHost: boolean;
   public getFlag(name: string): (boolean | undefined);
   public getFlagCategory(name: string): string;
   public getFlagDescription(name: string): string;
   public getFlagNames(): Array<string>;
   public isFlagReadOnly(name: string): boolean;
   public registerFlag(name: string, defaultValue: boolean, category: string, description: string): void;
   public setFlag(name: string, value: boolean): void;
   private constructor();
}
export class FloodResult {
   public readonly blockCount: number;
   public readonly blockLimitReached: boolean;
   public readonly loweringWater: boolean;
   public readonly max: server.Vector3;
   public readonly min: server.Vector3;
   public readonly operation: FloodOperation;
   public readonly targetLocation: server.Vector3;
   public readonly valid: boolean;
   private constructor();
}
//@ts-ignore
export class FloodResultTaskPromise extends server_editor.TaskPromiseBase {
   public readonly promise: Promise<FloodResult>;
   private constructor();
}
export class FloodSession {
   public apply(result: FloodResult, applyLava: boolean, allowTruncatedResult: boolean, transactionName: string, maxBlocksPerTick?: number): server_editor.VoidTaskPromise;
   public calculate(targetLocation: server.Vector3, currentWaterLevel: number, maxBlocksPerTick?: number): FloodResultTaskPromise;
   public commit(targetLocation: server.Vector3, currentWaterLevel: number): Promise<FloodResult>;
   public dispose(): void;
   private constructor();
}
export class FloodTools {
   public createSession(location: server.Vector3): FloodSession;
   private constructor();
}
export class InputService {
   public focusViewport(): void;
   public getKeyBindingProcessingState(contextId: string, bindingId: string): (number | undefined);
   public registerBindingCategory(id: string, label: string, order: number): void;
   public registerKeyBinding(contextId: string, bindingId: string, key: number, modifier: server_editor.InputModifier, info: InputBindingInfo): void;
   public registerMouseBinding(contextId: string, bindingId: string, mouseAction: server_editor.MouseActionCategory): void;
   public setMouseIcon(contextId: string, mouseIcon?: server_editor.MouseCursorIconType): void;
   public tryGetBindingCategoryInfo(id: string): (BindingCategoryInfo | undefined);
   public unregisterBindingCategory(id: string): void;
   public unregisterKeyBinding(contextId: string, bindingId: string): void;
   public unregisterMouseBinding(contextId: string, bindingId: string): void;
   public updateKeyBindingProcessingState(contextId: string, bindingId: string, state?: number): void;
   private constructor();
}
export class InternalPersistenceManager {
   public createGroup(namespacedName: string, options: PersistenceGroupCreationOptions): PersistenceGroup;
   public deleteGroup(namespacedName: string, options: PersistenceGroupCreationOptions): void;
   public disposeAllGroups(): void;
   public fetchGroups(options: PersistenceQueryGroupOptions): Array<PersistenceGroup>;
   public getGroup(namespacedName: string, options: PersistenceGroupCreationOptions): (PersistenceGroup | undefined);
   public getOrCreateGroup(namespacedName: string, options: PersistenceGroupCreationOptions): PersistenceGroup;
   public requestClientGroup(namespacedName: string, options: PersistenceGroupCreationOptions, callback: (arg0?: PersistenceGroup)=>void): void;
   private constructor();
}
export class InternalPlayerServiceContext {
   public readonly annotationManager: AnnotationManager;
   public readonly clientFilesystem: ClientFilesystem;
   public readonly clientInteractiveTools: ClientInteractiveTools;
   public readonly dataStore: DataStore;
   public readonly dataTransfer: DataTransferManager;
   public readonly exportManager: ExportManager;
   public readonly featureFlags: FeatureFlagManager;
   public readonly floodTool: FloodTools;
   public readonly input: InputService;
   public readonly internalPersistenceManager: InternalPersistenceManager;
   public readonly jigsawService: JigsawService;
   public readonly meshCacheManager: MeshCacheManager;
   public readonly playtest: PlaytestManager;
   public readonly prefabManager: PrefabManager;
   public readonly realmsService: RealmsService;
   public readonly regionManager: PlayerProjectRegionManager;
   public readonly studioBridge: StudioBridgeEditSessionManager;
   public runCoroutineWatchdogStressTest(): server_editor.VoidTaskPromise;
   public runLongRunningTaskBurstTest(durationSeconds: number, taskCount: number, maxStaggerSeconds: number): server_editor.VoidTaskPromise;
   public runLongRunningTaskTest(durationSeconds: number): server_editor.VoidTaskPromise;
   public runLongRunningTaskTestClient(durationSeconds: number): void;
   private constructor();
}
export class JigsawService {
   public deleteRegistryData(registryName: string): void;
   public generateJigsaw(registryName: string, startingPool: string, startTarget: string, seed: server.Vector3, depth: number, maxHorizontalDistanceFromCenter: number, validateRegistry: boolean, clipboardItem: server_editor.ClipboardItem): Promise<Array<EditorJigsawSection>>;
   public getEmptyRegistryFiles(): Record<string,string>;
   public getExportLocation(): string;
   public getJigsawBlockData(pos: server.Vector3): JigsawBlockData;
   public getRegistryData(registryName: string): Record<string,Array<EditorRegistryFile>>;
   public getRegistryList(): Array<string>;
   public setJigsawBlockData(pos: server.Vector3, jigsawData: JigsawBlockData): void;
   public setRegistryData(registryName: string, processorData: Array<EditorRegistryFile>, structureData: Array<EditorRegistryFile>, structureSetData: Array<EditorRegistryFile>, templatePoolData: Array<EditorRegistryFile>): Promise<Array<string>>;
   private constructor();
}
export class LeasedAnnotationInstance {
   public readonly instance: AnnotationInstance;
   public dispose(): void;
   private constructor();
}
export class MeshCacheManager {
   public cancelPlacement(requestId: string): void;
   public commitToWorld(meshId: string, options: MeshPlacementOptions): Promise<MeshPlacementResult>;
   public getColorSources(meshId: string, maxColorCount: number): Array<MeshColorSource>;
   public getMeshList(): Array<MeshInfo>;
   public loadMesh(filePath: string, options?: MeshLoadOptions): Promise<MeshInfo>;
   public unloadMesh(meshId: string): void;
   private constructor();
}
export class MinecraftEditorInternal {
   public readonly customDimensionManager: CustomDimensionManager;
   public readonly isNewLevel: boolean;
   public readonly isRealmsServer: boolean;
   public readonly regionManager: ProjectRegionManager;
   public createCustomBiomeSource(config: CustomBiomeSourceConfig): CustomBiomeSource;
   public fillBiomes(dimension: server.Dimension, volume: server.BlockVolumeBase | server_editor.RelativeVolumeListBlockVolume, biome: server.BiomeType, options?: BiomeFillOptions): void;
   public fireTelemetryEvent(player: server.Player, source: string, eventName: string, metadata: string): void;
   public getPlayerServices(player: server.Player): InternalPlayerServiceContext;
   public registerExtension(extensionName: string, activationFunction: (arg0: server_editor.ExtensionContext)=>void, sessionLifecycleFunction: (arg0: server_editor.ExtensionContext)=>void, shutdownFunction: (arg0: server_editor.ExtensionContext)=>void, options?: server_editor.ExtensionOptionalParameters): server_editor.Extension;
   public reloadEditor(): void;
   private constructor();
}
export class PersistenceGroup {
   public createItem(itemName: string, defaultJsonValue?: string): PersistenceGroupItem;
   public deleteItem(itemName: string): void;
   public dispose(): boolean;
   public disposeAllGroupItems(): void;
   public disposeGroupItem(key: string): boolean;
   public fetchItem(itemName: string): (PersistenceGroupItem | undefined);
   public getOrCreateItem(itemName: string, defaultJsonValue?: string): PersistenceGroupItem;
   public listItems(): Array<string>;
   private constructor();
}
export class PersistenceGroupItem {
   public commit(): void;
   public getAsJSON(): string;
   public getKey(): string;
   public getValue(): string;
   public setValue(value: string): void;
   private constructor();
}
export class PlayerProjectRegionManager {
   public collectMetrics(): ProjectRegionGlobalMetrics;
   public disposeAllRegions(): void;
   public disposeRegion(id: string): boolean;
   public getCursorRegion(): ProjectRegion;
   public getSelectionRegion(): ProjectRegion;
   public leaseRegion(options: ProjectRegionOptions): ProjectRegion;
   private constructor();
}
export class PlaytestManager {
   public beginPlaytest(options: server_editor.GameOptions, bakeLayouts?: boolean): Promise<PlaytestSessionResult>;
   public cancelPlaytest(): boolean;
   public getPlaytestProgress(): (ExportProgress | undefined);
   public getPlaytestSessionAvailability(): PlaytestSessionResult;
   private constructor();
}
//@ts-ignore
export class PrefabBakeTaskPromise extends server_editor.TaskPromiseBase {
   public readonly promise: Promise<PrefabBakeResult>;
   private constructor();
}
export class PrefabInstanceInteractionEvent {
   public readonly eventData: PrefabInstanceInteractionEventClicked | PrefabInstanceInteractionEventMoved | PrefabInstanceInteractionEventMoveRejected;
   public readonly eventType: PrefabInstanceInteractionEventType;
   public readonly instance: PrefabTemplateInstance;
   private constructor();
}
export class PrefabInstanceTransactionOperation {
   public addCreateOperation(operationHandler: PrefabInstanceTransactionOperationHandler, instance: PrefabTemplateInstance): void;
   public addDeleteOperation(operationHandler: PrefabInstanceTransactionOperationHandler, instance: PrefabTemplateInstance): void;
   public addOperationHandler(transactionHandler: server_editor.TransactionHandler, closure: (arg0: string, arg1?: string)=>void): PrefabInstanceTransactionOperationHandler;
   public constructor(prefabManager: PrefabManager, pendingTransaction: server_editor.PendingTransaction);
   public trackChange(operationHandler: PrefabInstanceTransactionOperationHandler, instance: PrefabTemplateInstance): boolean;
}
//@ts-ignore
export class PrefabInstanceTransactionOperationHandler extends server_editor.TransactionOperationHandler {
   private constructor();
}
export class PrefabManager {
   public readonly instanceInteractionEvents: PrefabServiceInstanceInteractionEvent;
   public addPrefabInstanceOperationHandler(transactionHandler: server_editor.TransactionHandler, closure: (arg0: string, arg1?: string)=>void): PrefabInstanceTransactionOperationHandler;
   public bakeAllInstances(): PrefabBakeTaskPromise;
   public bakeInstances(instances: Array<PrefabTemplateInstance>): PrefabBakeTaskPromise;
   public beginCapturingMouseClicks(): void;
   public clearSelectedInstances(): void;
   public cloneTemplate(templateOrMetadataToClone: PrefabTemplate | PrefabTemplateMetadata, newName: string, optionalNewDisplayName?: string): PrefabTemplate;
   public createTemplate(name: string, options?: PrefabServiceCreateTemplateOptions): PrefabTemplate;
   public deleteInstance(instance: PrefabTemplateInstance): void;
   public deleteTemplate(templateOrMetadata: PrefabTemplate | PrefabTemplateMetadata): void;
   public deselectInstance(instance: PrefabTemplateInstance): void;
   public endCapturingMouseClicks(): void;
   public getBakeProgress(): (PrefabBakeProgress | undefined);
   public getBakeRecoveryProgress(): (PrefabBakeProgress | undefined);
   public getChangeRevision(): number;
   public getInstanceById(instanceId: string): (PrefabTemplateInstance | undefined);
   public getTemplate(searchMetadata_or_fullyQualifiedName: PrefabTemplateMetadata | string): PrefabTemplate;
   public getTemplateInstances(templateOrMetadata: PrefabTemplate | PrefabTemplateMetadata): Array<PrefabTemplateInstanceLocation>;
   public getTemplateList(): Array<PrefabTemplateMetadata>;
   public isBakeInProgress(): boolean;
   public selectInstance(instance: PrefabTemplateInstance, append: boolean): void;
   public validateInstancePlacement(templateOrMetadata: PrefabTemplate | PrefabTemplateMetadata, location: server.Vector3, options?: ValidateInstancePlacementOptions): PrefabPlacementValidation;
   public validatePlacedInstanceBounds(instance: PrefabTemplateInstance): PrefabPlacementValidation;
   public validatePlacedInstanceBoundsAt(instance: PrefabTemplateInstance, location: server.Vector3, options?: PrefabTemplateCreateInstanceOptions): PrefabPlacementValidation;
   private constructor();
}
export class PrefabServiceInstanceInteractionEvent {
   public subscribe(callback: (arg0: PrefabInstanceInteractionEvent)=>void): (arg0: PrefabInstanceInteractionEvent)=>void;
   public unsubscribe(callback: (arg0: PrefabInstanceInteractionEvent)=>void): void;
   private constructor();
}
export class PrefabTemplate {
   public description: string;
   public displayName: string;
   public readonly instanceCount: number;
   public readonly name: string;
   public notes: string;
   public readonly size: server.Vector3;
   public readonly source: PrefabSource;
   public addStructure(structure: server_editor.EditorStructure, options?: PrefabTemplateAddStructureOptions): PrefabTemplateStructure;
   public createInstance(location: server.Vector3, options?: PrefabTemplateCreateInstanceOptions): PrefabTemplateInstance;
   public getMetadata(): PrefabTemplateMetadata;
   public getTags(): Array<string>;
   public getTemplateStructures(): Array<PrefabTemplateStructure>;
   public removeStructure(templateStructure: PrefabTemplateStructure): void;
   public setName(newName: string): void;
   public setStructureOrder(structureIds: Array<string>): void;
   public setTags(newTags: Array<string>): void;
   private constructor();
}
export class PrefabTemplateInstance {
   public readonly id: string;
   public instanceMirror: server.StructureMirrorAxis;
   public instanceRotation: server.StructureRotation;
   public readonly isValid: boolean;
   public location: server.Vector3;
   public getStructureRefs(): Array<PrefabTemplateInstanceStructure>;
   public getTemplate(): PrefabTemplate;
   public getWorldBounds(): PrefabTemplateInstanceBounds;
   private constructor();
}
export class PrefabTemplateInstanceStructure {
   public instanceMirror: server.StructureMirrorAxis;
   public instanceRotation: server.StructureRotation;
   public getTemplateStructure(): PrefabTemplateStructure;
   private constructor();
}
export class PrefabTemplateStructure {
   public readonly id: string;
   public instanceMirror: server.StructureMirrorAxis;
   public instanceOffset: server.Vector3;
   public instanceRotation: server.StructureRotation;
   public readonly structureNormalizedOrigin: server.Vector3;
   public readonly structureOffset: server.Vector3;
   public readonly structureSize: server.Vector3;
   public getStructure(): server_editor.EditorStructure;
   private constructor();
}
export class ProjectRegion {
   public readonly availabilityMode: ProjectRegionAvailabilityMode;
   public readonly id: string;
   public readonly isValid: boolean;
   public dispose(): boolean;
   public getAvailableLocationFromRay(location: server.Vector3, direction: server.Vector3, options?: server.BlockRaycastOptions): (server.Vector3 | undefined);
   public getBlock(location: server.Vector3): (server.Block | undefined);
   public getBlockMapColor(location: server.Vector3): server.RGBA;
   public getBlockPermutation(location: server.Vector3): server.BlockPermutation;
   public getBlockTypeId(location: server.Vector3): string;
   public getBounds(): server.BlockBoundingBox;
   public isAirBlock(location: server.Vector3): boolean;
   public isAreaAvailable(boundingBox: server.BlockBoundingBox): boolean;
   public isAvailable(): boolean;
   public isBlockWaterLogged(location: server.Vector3): boolean;
   public isLiquidBlock(location: server.Vector3): boolean;
   public isLocationAvailable(location: server.Vector3): boolean;
   public isSolidBlock(location: server.Vector3): boolean;
   public requestBlockOperationArea(volume: server_editor.RelativeVolumeListBlockVolume, callback: (arg0: server.BlockLocationIterator)=>void): Promise<void>;
   public requestExpandToContain(extentX: common.NumberRange, extentZ: common.NumberRange): Promise<void>;
   public requestExtentsUpdate(extentX: common.NumberRange, extentZ: common.NumberRange): Promise<void>;
   public requestMove(center: server.Vector3): Promise<void>;
   public setBlockType(location: server.Vector3, blockType: server.BlockType | string): void;
   public setBlockWaterlogged(location: server.Vector3, isWaterlogged: boolean): void;
   public spawnEntity(identifier: server.EntityType | string, location: server.Vector3, rotation?: number): server.Entity;
   public waitUntilAvailable(): Promise<void>;
   public waitUntilBoundsAvailable(boundingBox: server.BlockBoundingBox): Promise<void>;
   private constructor();
}
export class ProjectRegionManager {
   public readonly isProcessingChunks: boolean;
   public getChunkProcessingState(): (ProjectRegionManagerChunkProcessingState | undefined);
   public pruneRegion(dimensionId: string, boundsList: Array<ProjectRegionExtents>): Promise<ProjectRegionManagerChunkProcessingState>;
   public regenerateRegion(dimensionId: string, boundsList: Array<ProjectRegionExtents>, areBoundsExcluded: boolean): Promise<ProjectRegionManagerChunkProcessingState>;
   private constructor();
}
export class RealmsService {
   public beginDownloadFromRealms(realmsWorldId: string, slotId: number, downloadAsProject: boolean): Promise<string>;
   public beginUploadToRealms(realmsWorldId: string, slotId: number, gameOptions: server_editor.GameOptions, bakeLayouts?: boolean): Promise<RealmsWorldUploadResult>;
   public cancelUploadToRealms(): boolean;
   public canUploadWorld(): boolean;
   public getRealmWorldlist(): Promise<Array<EditorRealmsWorld>>;
   public getServiceStatus(): RealmsServiceStatus;
   public getSlots(worldId: string): Promise<Array<EditorRealmsWorldSlot>>;
   public isRealmsServiceAvailable(): EditorRealmsServiceAvailability;
   private constructor();
}
export class SaveFileHandle {
   public readonly path: string;
   public write(contents: string): Promise<void>;
   private constructor();
}
export class StudioBridgeEditSession {
   public readonly id: string;
   public cancel(): Promise<void>;
   public submit(): Promise<void>;
   private constructor();
}
export class StudioBridgeEditSessionManager {
   public readonly sessionStarted: StudioBridgeEditSessionStartedEventSignal;
   public getSessionId(): string;
   public isSessionActive(): boolean;
   private constructor();
}
export class StudioBridgeEditSessionStartedEventSignal {
   public subscribe(callback: (arg0: StudioBridgeEditSession)=>void): (arg0: StudioBridgeEditSession)=>void;
   public unsubscribe(callback: (arg0: StudioBridgeEditSession)=>void): void;
   private constructor();
}
//@ts-ignore
export class StudioBridgeStructureEditSession extends StudioBridgeEditSession {
   private constructor();
}
//@ts-ignore
export class TextAnnotationInstance extends AnnotationInstance {
   public anchorOrientation: AnnotationAnchorOrientation;
   public body: string;
   public bodyTextColor: server.RGBA;
   public bodyTextSize: number;
   public facing: AnnotationFacing;
   public rotation?: server.Vector3;
   public showBody: boolean;
   public showTitle: boolean;
   public titleColor: server.RGBA;
   public titleTextSize: number;
   public widthLimit: number;
   private constructor();
}


export const editorInternal: MinecraftEditorInternal;


//@ts-ignore
export class PrefabErrorInvalidInstance extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabErrorInvalidName extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabErrorInvalidStructure extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabErrorInvalidTemplate extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabErrorInvalidTemplateStructure extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabErrorStringInvalidLength extends Error {
   public readonly length: number;
   public readonly maxLength: number;
   public readonly string: string;
   private constructor();
}
//@ts-ignore
export class PrefabErrorValueOutOfBounds extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabServiceError extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabTemplateExists extends Error {
   private constructor();
}
//@ts-ignore
export class PrefabTemplateNotFound extends Error {
   private constructor();
}