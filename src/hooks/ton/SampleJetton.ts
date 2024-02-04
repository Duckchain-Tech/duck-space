import { 
    Cell,
    Slice, 
    Address, 
    Builder, 
    beginCell, 
    ComputeError, 
    TupleItem, 
    TupleReader, 
    Dictionary, 
    contractAddress, 
    ContractProvider, 
    Sender, 
    Contract, 
    ContractABI, 
    ABIType,
    ABIGetter,
    ABIReceiver,
    TupleBuilder,
    DictionaryValue
} from '@ton/core';

export type StateInit = {
    $$type: 'StateInit';
    code: Cell;
    data: Cell;
}

export function storeStateInit(src: StateInit) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeRef(src.code);
        b_0.storeRef(src.data);
    };
}

export function loadStateInit(slice: Slice) {
    let sc_0 = slice;
    let _code = sc_0.loadRef();
    let _data = sc_0.loadRef();
    return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function loadTupleStateInit(source: TupleReader) {
    let _code = source.readCell();
    let _data = source.readCell();
    return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function loadGetterTupleStateInit(source: TupleReader) {
    let _code = source.readCell();
    let _data = source.readCell();
    return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function storeTupleStateInit(source: StateInit) {
    let builder = new TupleBuilder();
    builder.writeCell(source.code);
    builder.writeCell(source.data);
    return builder.build();
}

function dictValueParserStateInit(): DictionaryValue<StateInit> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStateInit(src)).endCell());
        },
        parse: (src) => {
            return loadStateInit(src.loadRef().beginParse());
        }
    }
}

export type StdAddress = {
    $$type: 'StdAddress';
    workchain: bigint;
    address: bigint;
}

export function storeStdAddress(src: StdAddress) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.workchain, 8);
        b_0.storeUint(src.address, 256);
    };
}

export function loadStdAddress(slice: Slice) {
    let sc_0 = slice;
    let _workchain = sc_0.loadIntBig(8);
    let _address = sc_0.loadUintBig(256);
    return { $$type: 'StdAddress' as const, workchain: _workchain, address: _address };
}

function loadTupleStdAddress(source: TupleReader) {
    let _workchain = source.readBigNumber();
    let _address = source.readBigNumber();
    return { $$type: 'StdAddress' as const, workchain: _workchain, address: _address };
}

function loadGetterTupleStdAddress(source: TupleReader) {
    let _workchain = source.readBigNumber();
    let _address = source.readBigNumber();
    return { $$type: 'StdAddress' as const, workchain: _workchain, address: _address };
}

function storeTupleStdAddress(source: StdAddress) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.workchain);
    builder.writeNumber(source.address);
    return builder.build();
}

function dictValueParserStdAddress(): DictionaryValue<StdAddress> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStdAddress(src)).endCell());
        },
        parse: (src) => {
            return loadStdAddress(src.loadRef().beginParse());
        }
    }
}

export type VarAddress = {
    $$type: 'VarAddress';
    workchain: bigint;
    address: Slice;
}

export function storeVarAddress(src: VarAddress) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.workchain, 32);
        b_0.storeRef(src.address.asCell());
    };
}

export function loadVarAddress(slice: Slice) {
    let sc_0 = slice;
    let _workchain = sc_0.loadIntBig(32);
    let _address = sc_0.loadRef().asSlice();
    return { $$type: 'VarAddress' as const, workchain: _workchain, address: _address };
}

function loadTupleVarAddress(source: TupleReader) {
    let _workchain = source.readBigNumber();
    let _address = source.readCell().asSlice();
    return { $$type: 'VarAddress' as const, workchain: _workchain, address: _address };
}

function loadGetterTupleVarAddress(source: TupleReader) {
    let _workchain = source.readBigNumber();
    let _address = source.readCell().asSlice();
    return { $$type: 'VarAddress' as const, workchain: _workchain, address: _address };
}

function storeTupleVarAddress(source: VarAddress) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.workchain);
    builder.writeSlice(source.address.asCell());
    return builder.build();
}

function dictValueParserVarAddress(): DictionaryValue<VarAddress> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeVarAddress(src)).endCell());
        },
        parse: (src) => {
            return loadVarAddress(src.loadRef().beginParse());
        }
    }
}

export type Context = {
    $$type: 'Context';
    bounced: boolean;
    sender: Address;
    value: bigint;
    raw: Slice;
}

export function storeContext(src: Context) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeBit(src.bounced);
        b_0.storeAddress(src.sender);
        b_0.storeInt(src.value, 257);
        b_0.storeRef(src.raw.asCell());
    };
}

export function loadContext(slice: Slice) {
    let sc_0 = slice;
    let _bounced = sc_0.loadBit();
    let _sender = sc_0.loadAddress();
    let _value = sc_0.loadIntBig(257);
    let _raw = sc_0.loadRef().asSlice();
    return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function loadTupleContext(source: TupleReader) {
    let _bounced = source.readBoolean();
    let _sender = source.readAddress();
    let _value = source.readBigNumber();
    let _raw = source.readCell().asSlice();
    return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function loadGetterTupleContext(source: TupleReader) {
    let _bounced = source.readBoolean();
    let _sender = source.readAddress();
    let _value = source.readBigNumber();
    let _raw = source.readCell().asSlice();
    return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function storeTupleContext(source: Context) {
    let builder = new TupleBuilder();
    builder.writeBoolean(source.bounced);
    builder.writeAddress(source.sender);
    builder.writeNumber(source.value);
    builder.writeSlice(source.raw.asCell());
    return builder.build();
}

function dictValueParserContext(): DictionaryValue<Context> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeContext(src)).endCell());
        },
        parse: (src) => {
            return loadContext(src.loadRef().beginParse());
        }
    }
}

export type SendParameters = {
    $$type: 'SendParameters';
    bounce: boolean;
    to: Address;
    value: bigint;
    mode: bigint;
    body: Cell | null;
    code: Cell | null;
    data: Cell | null;
}

export function storeSendParameters(src: SendParameters) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeBit(src.bounce);
        b_0.storeAddress(src.to);
        b_0.storeInt(src.value, 257);
        b_0.storeInt(src.mode, 257);
        if (src.body !== null && src.body !== undefined) { b_0.storeBit(true).storeRef(src.body); } else { b_0.storeBit(false); }
        if (src.code !== null && src.code !== undefined) { b_0.storeBit(true).storeRef(src.code); } else { b_0.storeBit(false); }
        if (src.data !== null && src.data !== undefined) { b_0.storeBit(true).storeRef(src.data); } else { b_0.storeBit(false); }
    };
}

export function loadSendParameters(slice: Slice) {
    let sc_0 = slice;
    let _bounce = sc_0.loadBit();
    let _to = sc_0.loadAddress();
    let _value = sc_0.loadIntBig(257);
    let _mode = sc_0.loadIntBig(257);
    let _body = sc_0.loadBit() ? sc_0.loadRef() : null;
    let _code = sc_0.loadBit() ? sc_0.loadRef() : null;
    let _data = sc_0.loadBit() ? sc_0.loadRef() : null;
    return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function loadTupleSendParameters(source: TupleReader) {
    let _bounce = source.readBoolean();
    let _to = source.readAddress();
    let _value = source.readBigNumber();
    let _mode = source.readBigNumber();
    let _body = source.readCellOpt();
    let _code = source.readCellOpt();
    let _data = source.readCellOpt();
    return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function loadGetterTupleSendParameters(source: TupleReader) {
    let _bounce = source.readBoolean();
    let _to = source.readAddress();
    let _value = source.readBigNumber();
    let _mode = source.readBigNumber();
    let _body = source.readCellOpt();
    let _code = source.readCellOpt();
    let _data = source.readCellOpt();
    return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function storeTupleSendParameters(source: SendParameters) {
    let builder = new TupleBuilder();
    builder.writeBoolean(source.bounce);
    builder.writeAddress(source.to);
    builder.writeNumber(source.value);
    builder.writeNumber(source.mode);
    builder.writeCell(source.body);
    builder.writeCell(source.code);
    builder.writeCell(source.data);
    return builder.build();
}

function dictValueParserSendParameters(): DictionaryValue<SendParameters> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeSendParameters(src)).endCell());
        },
        parse: (src) => {
            return loadSendParameters(src.loadRef().beginParse());
        }
    }
}

export type Deploy = {
    $$type: 'Deploy';
    queryId: bigint;
}

export function storeDeploy(src: Deploy) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2490013878, 32);
        b_0.storeUint(src.queryId, 64);
    };
}

export function loadDeploy(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2490013878) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    return { $$type: 'Deploy' as const, queryId: _queryId };
}

function loadTupleDeploy(source: TupleReader) {
    let _queryId = source.readBigNumber();
    return { $$type: 'Deploy' as const, queryId: _queryId };
}

function loadGetterTupleDeploy(source: TupleReader) {
    let _queryId = source.readBigNumber();
    return { $$type: 'Deploy' as const, queryId: _queryId };
}

function storeTupleDeploy(source: Deploy) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    return builder.build();
}

function dictValueParserDeploy(): DictionaryValue<Deploy> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeDeploy(src)).endCell());
        },
        parse: (src) => {
            return loadDeploy(src.loadRef().beginParse());
        }
    }
}

export type DeployOk = {
    $$type: 'DeployOk';
    queryId: bigint;
}

export function storeDeployOk(src: DeployOk) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2952335191, 32);
        b_0.storeUint(src.queryId, 64);
    };
}

export function loadDeployOk(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2952335191) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function loadTupleDeployOk(source: TupleReader) {
    let _queryId = source.readBigNumber();
    return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function loadGetterTupleDeployOk(source: TupleReader) {
    let _queryId = source.readBigNumber();
    return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function storeTupleDeployOk(source: DeployOk) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    return builder.build();
}

function dictValueParserDeployOk(): DictionaryValue<DeployOk> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeDeployOk(src)).endCell());
        },
        parse: (src) => {
            return loadDeployOk(src.loadRef().beginParse());
        }
    }
}

export type FactoryDeploy = {
    $$type: 'FactoryDeploy';
    queryId: bigint;
    cashback: Address;
}

export function storeFactoryDeploy(src: FactoryDeploy) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(1829761339, 32);
        b_0.storeUint(src.queryId, 64);
        b_0.storeAddress(src.cashback);
    };
}

export function loadFactoryDeploy(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 1829761339) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    let _cashback = sc_0.loadAddress();
    return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function loadTupleFactoryDeploy(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _cashback = source.readAddress();
    return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function loadGetterTupleFactoryDeploy(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _cashback = source.readAddress();
    return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function storeTupleFactoryDeploy(source: FactoryDeploy) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    builder.writeAddress(source.cashback);
    return builder.build();
}

function dictValueParserFactoryDeploy(): DictionaryValue<FactoryDeploy> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeFactoryDeploy(src)).endCell());
        },
        parse: (src) => {
            return loadFactoryDeploy(src.loadRef().beginParse());
        }
    }
}

export type ChangeOwner = {
    $$type: 'ChangeOwner';
    queryId: bigint;
    newOwner: Address;
}

export function storeChangeOwner(src: ChangeOwner) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2174598809, 32);
        b_0.storeUint(src.queryId, 64);
        b_0.storeAddress(src.newOwner);
    };
}

export function loadChangeOwner(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2174598809) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    let _newOwner = sc_0.loadAddress();
    return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadTupleChangeOwner(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _newOwner = source.readAddress();
    return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadGetterTupleChangeOwner(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _newOwner = source.readAddress();
    return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function storeTupleChangeOwner(source: ChangeOwner) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    builder.writeAddress(source.newOwner);
    return builder.build();
}

function dictValueParserChangeOwner(): DictionaryValue<ChangeOwner> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeChangeOwner(src)).endCell());
        },
        parse: (src) => {
            return loadChangeOwner(src.loadRef().beginParse());
        }
    }
}

export type ChangeOwnerOk = {
    $$type: 'ChangeOwnerOk';
    queryId: bigint;
    newOwner: Address;
}

export function storeChangeOwnerOk(src: ChangeOwnerOk) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(846932810, 32);
        b_0.storeUint(src.queryId, 64);
        b_0.storeAddress(src.newOwner);
    };
}

export function loadChangeOwnerOk(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 846932810) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    let _newOwner = sc_0.loadAddress();
    return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadTupleChangeOwnerOk(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _newOwner = source.readAddress();
    return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadGetterTupleChangeOwnerOk(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _newOwner = source.readAddress();
    return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function storeTupleChangeOwnerOk(source: ChangeOwnerOk) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    builder.writeAddress(source.newOwner);
    return builder.build();
}

function dictValueParserChangeOwnerOk(): DictionaryValue<ChangeOwnerOk> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeChangeOwnerOk(src)).endCell());
        },
        parse: (src) => {
            return loadChangeOwnerOk(src.loadRef().beginParse());
        }
    }
}

export type JettonDefaultWallet$Data = {
    $$type: 'JettonDefaultWallet$Data';
    balance: bigint;
    owner: Address;
    master: Address;
}

export function storeJettonDefaultWallet$Data(src: JettonDefaultWallet$Data) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeCoins(src.balance);
        b_0.storeAddress(src.owner);
        b_0.storeAddress(src.master);
    };
}

export function loadJettonDefaultWallet$Data(slice: Slice) {
    let sc_0 = slice;
    let _balance = sc_0.loadCoins();
    let _owner = sc_0.loadAddress();
    let _master = sc_0.loadAddress();
    return { $$type: 'JettonDefaultWallet$Data' as const, balance: _balance, owner: _owner, master: _master };
}

function loadTupleJettonDefaultWallet$Data(source: TupleReader) {
    let _balance = source.readBigNumber();
    let _owner = source.readAddress();
    let _master = source.readAddress();
    return { $$type: 'JettonDefaultWallet$Data' as const, balance: _balance, owner: _owner, master: _master };
}

function loadGetterTupleJettonDefaultWallet$Data(source: TupleReader) {
    let _balance = source.readBigNumber();
    let _owner = source.readAddress();
    let _master = source.readAddress();
    return { $$type: 'JettonDefaultWallet$Data' as const, balance: _balance, owner: _owner, master: _master };
}

function storeTupleJettonDefaultWallet$Data(source: JettonDefaultWallet$Data) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.balance);
    builder.writeAddress(source.owner);
    builder.writeAddress(source.master);
    return builder.build();
}

function dictValueParserJettonDefaultWallet$Data(): DictionaryValue<JettonDefaultWallet$Data> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeJettonDefaultWallet$Data(src)).endCell());
        },
        parse: (src) => {
            return loadJettonDefaultWallet$Data(src.loadRef().beginParse());
        }
    }
}

export type JettonData = {
    $$type: 'JettonData';
    total_supply: bigint;
    mintable: boolean;
    owner: Address;
    content: Cell;
    wallet_code: Cell;
}

export function storeJettonData(src: JettonData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.total_supply, 257);
        b_0.storeBit(src.mintable);
        b_0.storeAddress(src.owner);
        b_0.storeRef(src.content);
        b_0.storeRef(src.wallet_code);
    };
}

export function loadJettonData(slice: Slice) {
    let sc_0 = slice;
    let _total_supply = sc_0.loadIntBig(257);
    let _mintable = sc_0.loadBit();
    let _owner = sc_0.loadAddress();
    let _content = sc_0.loadRef();
    let _wallet_code = sc_0.loadRef();
    return { $$type: 'JettonData' as const, total_supply: _total_supply, mintable: _mintable, owner: _owner, content: _content, wallet_code: _wallet_code };
}

function loadTupleJettonData(source: TupleReader) {
    let _total_supply = source.readBigNumber();
    let _mintable = source.readBoolean();
    let _owner = source.readAddress();
    let _content = source.readCell();
    let _wallet_code = source.readCell();
    return { $$type: 'JettonData' as const, total_supply: _total_supply, mintable: _mintable, owner: _owner, content: _content, wallet_code: _wallet_code };
}

function loadGetterTupleJettonData(source: TupleReader) {
    let _total_supply = source.readBigNumber();
    let _mintable = source.readBoolean();
    let _owner = source.readAddress();
    let _content = source.readCell();
    let _wallet_code = source.readCell();
    return { $$type: 'JettonData' as const, total_supply: _total_supply, mintable: _mintable, owner: _owner, content: _content, wallet_code: _wallet_code };
}

function storeTupleJettonData(source: JettonData) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.total_supply);
    builder.writeBoolean(source.mintable);
    builder.writeAddress(source.owner);
    builder.writeCell(source.content);
    builder.writeCell(source.wallet_code);
    return builder.build();
}

function dictValueParserJettonData(): DictionaryValue<JettonData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeJettonData(src)).endCell());
        },
        parse: (src) => {
            return loadJettonData(src.loadRef().beginParse());
        }
    }
}

export type JettonWalletData = {
    $$type: 'JettonWalletData';
    balance: bigint;
    owner: Address;
    master: Address;
    code: Cell;
}

export function storeJettonWalletData(src: JettonWalletData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.balance, 257);
        b_0.storeAddress(src.owner);
        b_0.storeAddress(src.master);
        b_0.storeRef(src.code);
    };
}

export function loadJettonWalletData(slice: Slice) {
    let sc_0 = slice;
    let _balance = sc_0.loadIntBig(257);
    let _owner = sc_0.loadAddress();
    let _master = sc_0.loadAddress();
    let _code = sc_0.loadRef();
    return { $$type: 'JettonWalletData' as const, balance: _balance, owner: _owner, master: _master, code: _code };
}

function loadTupleJettonWalletData(source: TupleReader) {
    let _balance = source.readBigNumber();
    let _owner = source.readAddress();
    let _master = source.readAddress();
    let _code = source.readCell();
    return { $$type: 'JettonWalletData' as const, balance: _balance, owner: _owner, master: _master, code: _code };
}

function loadGetterTupleJettonWalletData(source: TupleReader) {
    let _balance = source.readBigNumber();
    let _owner = source.readAddress();
    let _master = source.readAddress();
    let _code = source.readCell();
    return { $$type: 'JettonWalletData' as const, balance: _balance, owner: _owner, master: _master, code: _code };
}

function storeTupleJettonWalletData(source: JettonWalletData) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.balance);
    builder.writeAddress(source.owner);
    builder.writeAddress(source.master);
    builder.writeCell(source.code);
    return builder.build();
}

function dictValueParserJettonWalletData(): DictionaryValue<JettonWalletData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeJettonWalletData(src)).endCell());
        },
        parse: (src) => {
            return loadJettonWalletData(src.loadRef().beginParse());
        }
    }
}

export type TokenTransfer = {
    $$type: 'TokenTransfer';
    query_id: bigint;
    amount: bigint;
    sender: Address;
    response_destination: Address | null;
    custom_payload: Cell | null;
    forward_ton_amount: bigint;
    forward_payload: Slice;
}

export function storeTokenTransfer(src: TokenTransfer) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(260734629, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.sender);
        b_0.storeAddress(src.response_destination);
        if (src.custom_payload !== null && src.custom_payload !== undefined) { b_0.storeBit(true).storeRef(src.custom_payload); } else { b_0.storeBit(false); }
        b_0.storeCoins(src.forward_ton_amount);
        b_0.storeBuilder(src.forward_payload.asBuilder());
    };
}

export function loadTokenTransfer(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 260734629) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _amount = sc_0.loadCoins();
    let _sender = sc_0.loadAddress();
    let _response_destination = sc_0.loadMaybeAddress();
    let _custom_payload = sc_0.loadBit() ? sc_0.loadRef() : null;
    let _forward_ton_amount = sc_0.loadCoins();
    let _forward_payload = sc_0;
    return { $$type: 'TokenTransfer' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination, custom_payload: _custom_payload, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadTupleTokenTransfer(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _sender = source.readAddress();
    let _response_destination = source.readAddressOpt();
    let _custom_payload = source.readCellOpt();
    let _forward_ton_amount = source.readBigNumber();
    let _forward_payload = source.readCell().asSlice();
    return { $$type: 'TokenTransfer' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination, custom_payload: _custom_payload, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadGetterTupleTokenTransfer(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _sender = source.readAddress();
    let _response_destination = source.readAddressOpt();
    let _custom_payload = source.readCellOpt();
    let _forward_ton_amount = source.readBigNumber();
    let _forward_payload = source.readCell().asSlice();
    return { $$type: 'TokenTransfer' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination, custom_payload: _custom_payload, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function storeTupleTokenTransfer(source: TokenTransfer) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeNumber(source.amount);
    builder.writeAddress(source.sender);
    builder.writeAddress(source.response_destination);
    builder.writeCell(source.custom_payload);
    builder.writeNumber(source.forward_ton_amount);
    builder.writeSlice(source.forward_payload.asCell());
    return builder.build();
}

function dictValueParserTokenTransfer(): DictionaryValue<TokenTransfer> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenTransfer(src)).endCell());
        },
        parse: (src) => {
            return loadTokenTransfer(src.loadRef().beginParse());
        }
    }
}

export type TokenTransferInternal = {
    $$type: 'TokenTransferInternal';
    query_id: bigint;
    amount: bigint;
    from: Address;
    response_destination: Address | null;
    forward_ton_amount: bigint;
    forward_payload: Slice;
}

export function storeTokenTransferInternal(src: TokenTransferInternal) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(395134233, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.from);
        b_0.storeAddress(src.response_destination);
        b_0.storeCoins(src.forward_ton_amount);
        b_0.storeBuilder(src.forward_payload.asBuilder());
    };
}

export function loadTokenTransferInternal(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 395134233) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _amount = sc_0.loadCoins();
    let _from = sc_0.loadAddress();
    let _response_destination = sc_0.loadMaybeAddress();
    let _forward_ton_amount = sc_0.loadCoins();
    let _forward_payload = sc_0;
    return { $$type: 'TokenTransferInternal' as const, query_id: _query_id, amount: _amount, from: _from, response_destination: _response_destination, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadTupleTokenTransferInternal(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _from = source.readAddress();
    let _response_destination = source.readAddressOpt();
    let _forward_ton_amount = source.readBigNumber();
    let _forward_payload = source.readCell().asSlice();
    return { $$type: 'TokenTransferInternal' as const, query_id: _query_id, amount: _amount, from: _from, response_destination: _response_destination, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function loadGetterTupleTokenTransferInternal(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _from = source.readAddress();
    let _response_destination = source.readAddressOpt();
    let _forward_ton_amount = source.readBigNumber();
    let _forward_payload = source.readCell().asSlice();
    return { $$type: 'TokenTransferInternal' as const, query_id: _query_id, amount: _amount, from: _from, response_destination: _response_destination, forward_ton_amount: _forward_ton_amount, forward_payload: _forward_payload };
}

function storeTupleTokenTransferInternal(source: TokenTransferInternal) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeNumber(source.amount);
    builder.writeAddress(source.from);
    builder.writeAddress(source.response_destination);
    builder.writeNumber(source.forward_ton_amount);
    builder.writeSlice(source.forward_payload.asCell());
    return builder.build();
}

function dictValueParserTokenTransferInternal(): DictionaryValue<TokenTransferInternal> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenTransferInternal(src)).endCell());
        },
        parse: (src) => {
            return loadTokenTransferInternal(src.loadRef().beginParse());
        }
    }
}

export type TokenNotification = {
    $$type: 'TokenNotification';
    query_id: bigint;
    amount: bigint;
    from: Address;
    forward_payload: Slice;
}

export function storeTokenNotification(src: TokenNotification) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(1935855772, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.from);
        b_0.storeBuilder(src.forward_payload.asBuilder());
    };
}

export function loadTokenNotification(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 1935855772) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _amount = sc_0.loadCoins();
    let _from = sc_0.loadAddress();
    let _forward_payload = sc_0;
    return { $$type: 'TokenNotification' as const, query_id: _query_id, amount: _amount, from: _from, forward_payload: _forward_payload };
}

function loadTupleTokenNotification(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _from = source.readAddress();
    let _forward_payload = source.readCell().asSlice();
    return { $$type: 'TokenNotification' as const, query_id: _query_id, amount: _amount, from: _from, forward_payload: _forward_payload };
}

function loadGetterTupleTokenNotification(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _from = source.readAddress();
    let _forward_payload = source.readCell().asSlice();
    return { $$type: 'TokenNotification' as const, query_id: _query_id, amount: _amount, from: _from, forward_payload: _forward_payload };
}

function storeTupleTokenNotification(source: TokenNotification) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeNumber(source.amount);
    builder.writeAddress(source.from);
    builder.writeSlice(source.forward_payload.asCell());
    return builder.build();
}

function dictValueParserTokenNotification(): DictionaryValue<TokenNotification> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenNotification(src)).endCell());
        },
        parse: (src) => {
            return loadTokenNotification(src.loadRef().beginParse());
        }
    }
}

export type TokenBurn = {
    $$type: 'TokenBurn';
    query_id: bigint;
    amount: bigint;
    response_destination: Address | null;
    custom_payload: Cell | null;
}

export function storeTokenBurn(src: TokenBurn) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(1499400124, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.response_destination);
        if (src.custom_payload !== null && src.custom_payload !== undefined) { b_0.storeBit(true).storeRef(src.custom_payload); } else { b_0.storeBit(false); }
    };
}

export function loadTokenBurn(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 1499400124) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _amount = sc_0.loadCoins();
    let _response_destination = sc_0.loadMaybeAddress();
    let _custom_payload = sc_0.loadBit() ? sc_0.loadRef() : null;
    return { $$type: 'TokenBurn' as const, query_id: _query_id, amount: _amount, response_destination: _response_destination, custom_payload: _custom_payload };
}

function loadTupleTokenBurn(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _response_destination = source.readAddressOpt();
    let _custom_payload = source.readCellOpt();
    return { $$type: 'TokenBurn' as const, query_id: _query_id, amount: _amount, response_destination: _response_destination, custom_payload: _custom_payload };
}

function loadGetterTupleTokenBurn(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _response_destination = source.readAddressOpt();
    let _custom_payload = source.readCellOpt();
    return { $$type: 'TokenBurn' as const, query_id: _query_id, amount: _amount, response_destination: _response_destination, custom_payload: _custom_payload };
}

function storeTupleTokenBurn(source: TokenBurn) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeNumber(source.amount);
    builder.writeAddress(source.response_destination);
    builder.writeCell(source.custom_payload);
    return builder.build();
}

function dictValueParserTokenBurn(): DictionaryValue<TokenBurn> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenBurn(src)).endCell());
        },
        parse: (src) => {
            return loadTokenBurn(src.loadRef().beginParse());
        }
    }
}

export type TokenBurnNotification = {
    $$type: 'TokenBurnNotification';
    query_id: bigint;
    amount: bigint;
    sender: Address;
    response_destination: Address | null;
}

export function storeTokenBurnNotification(src: TokenBurnNotification) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2078119902, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.sender);
        b_0.storeAddress(src.response_destination);
    };
}

export function loadTokenBurnNotification(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2078119902) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _amount = sc_0.loadCoins();
    let _sender = sc_0.loadAddress();
    let _response_destination = sc_0.loadMaybeAddress();
    return { $$type: 'TokenBurnNotification' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination };
}

function loadTupleTokenBurnNotification(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _sender = source.readAddress();
    let _response_destination = source.readAddressOpt();
    return { $$type: 'TokenBurnNotification' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination };
}

function loadGetterTupleTokenBurnNotification(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _sender = source.readAddress();
    let _response_destination = source.readAddressOpt();
    return { $$type: 'TokenBurnNotification' as const, query_id: _query_id, amount: _amount, sender: _sender, response_destination: _response_destination };
}

function storeTupleTokenBurnNotification(source: TokenBurnNotification) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeNumber(source.amount);
    builder.writeAddress(source.sender);
    builder.writeAddress(source.response_destination);
    return builder.build();
}

function dictValueParserTokenBurnNotification(): DictionaryValue<TokenBurnNotification> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenBurnNotification(src)).endCell());
        },
        parse: (src) => {
            return loadTokenBurnNotification(src.loadRef().beginParse());
        }
    }
}

export type TokenExcesses = {
    $$type: 'TokenExcesses';
    query_id: bigint;
}

export function storeTokenExcesses(src: TokenExcesses) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(3576854235, 32);
        b_0.storeUint(src.query_id, 64);
    };
}

export function loadTokenExcesses(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 3576854235) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    return { $$type: 'TokenExcesses' as const, query_id: _query_id };
}

function loadTupleTokenExcesses(source: TupleReader) {
    let _query_id = source.readBigNumber();
    return { $$type: 'TokenExcesses' as const, query_id: _query_id };
}

function loadGetterTupleTokenExcesses(source: TupleReader) {
    let _query_id = source.readBigNumber();
    return { $$type: 'TokenExcesses' as const, query_id: _query_id };
}

function storeTupleTokenExcesses(source: TokenExcesses) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    return builder.build();
}

function dictValueParserTokenExcesses(): DictionaryValue<TokenExcesses> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenExcesses(src)).endCell());
        },
        parse: (src) => {
            return loadTokenExcesses(src.loadRef().beginParse());
        }
    }
}

export type TokenUpdateContent = {
    $$type: 'TokenUpdateContent';
    content: Cell;
}

export function storeTokenUpdateContent(src: TokenUpdateContent) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2937889386, 32);
        b_0.storeRef(src.content);
    };
}

export function loadTokenUpdateContent(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2937889386) { throw Error('Invalid prefix'); }
    let _content = sc_0.loadRef();
    return { $$type: 'TokenUpdateContent' as const, content: _content };
}

function loadTupleTokenUpdateContent(source: TupleReader) {
    let _content = source.readCell();
    return { $$type: 'TokenUpdateContent' as const, content: _content };
}

function loadGetterTupleTokenUpdateContent(source: TupleReader) {
    let _content = source.readCell();
    return { $$type: 'TokenUpdateContent' as const, content: _content };
}

function storeTupleTokenUpdateContent(source: TokenUpdateContent) {
    let builder = new TupleBuilder();
    builder.writeCell(source.content);
    return builder.build();
}

function dictValueParserTokenUpdateContent(): DictionaryValue<TokenUpdateContent> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTokenUpdateContent(src)).endCell());
        },
        parse: (src) => {
            return loadTokenUpdateContent(src.loadRef().beginParse());
        }
    }
}

export type ProvideWalletAddress = {
    $$type: 'ProvideWalletAddress';
    query_id: bigint;
    owner_address: Address;
    include_address: boolean;
}

export function storeProvideWalletAddress(src: ProvideWalletAddress) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(745978227, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeAddress(src.owner_address);
        b_0.storeBit(src.include_address);
    };
}

export function loadProvideWalletAddress(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 745978227) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _owner_address = sc_0.loadAddress();
    let _include_address = sc_0.loadBit();
    return { $$type: 'ProvideWalletAddress' as const, query_id: _query_id, owner_address: _owner_address, include_address: _include_address };
}

function loadTupleProvideWalletAddress(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _owner_address = source.readAddress();
    let _include_address = source.readBoolean();
    return { $$type: 'ProvideWalletAddress' as const, query_id: _query_id, owner_address: _owner_address, include_address: _include_address };
}

function loadGetterTupleProvideWalletAddress(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _owner_address = source.readAddress();
    let _include_address = source.readBoolean();
    return { $$type: 'ProvideWalletAddress' as const, query_id: _query_id, owner_address: _owner_address, include_address: _include_address };
}

function storeTupleProvideWalletAddress(source: ProvideWalletAddress) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeAddress(source.owner_address);
    builder.writeBoolean(source.include_address);
    return builder.build();
}

function dictValueParserProvideWalletAddress(): DictionaryValue<ProvideWalletAddress> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeProvideWalletAddress(src)).endCell());
        },
        parse: (src) => {
            return loadProvideWalletAddress(src.loadRef().beginParse());
        }
    }
}

export type TakeWalletAddress = {
    $$type: 'TakeWalletAddress';
    query_id: bigint;
    wallet_address: Address;
    owner_address: Slice;
}

export function storeTakeWalletAddress(src: TakeWalletAddress) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(3513996288, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeAddress(src.wallet_address);
        b_0.storeBuilder(src.owner_address.asBuilder());
    };
}

export function loadTakeWalletAddress(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 3513996288) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _wallet_address = sc_0.loadAddress();
    let _owner_address = sc_0;
    return { $$type: 'TakeWalletAddress' as const, query_id: _query_id, wallet_address: _wallet_address, owner_address: _owner_address };
}

function loadTupleTakeWalletAddress(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _wallet_address = source.readAddress();
    let _owner_address = source.readCell().asSlice();
    return { $$type: 'TakeWalletAddress' as const, query_id: _query_id, wallet_address: _wallet_address, owner_address: _owner_address };
}

function loadGetterTupleTakeWalletAddress(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _wallet_address = source.readAddress();
    let _owner_address = source.readCell().asSlice();
    return { $$type: 'TakeWalletAddress' as const, query_id: _query_id, wallet_address: _wallet_address, owner_address: _owner_address };
}

function storeTupleTakeWalletAddress(source: TakeWalletAddress) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeAddress(source.wallet_address);
    builder.writeSlice(source.owner_address.asCell());
    return builder.build();
}

function dictValueParserTakeWalletAddress(): DictionaryValue<TakeWalletAddress> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTakeWalletAddress(src)).endCell());
        },
        parse: (src) => {
            return loadTakeWalletAddress(src.loadRef().beginParse());
        }
    }
}

export type Mint = {
    $$type: 'Mint';
    amount: bigint;
    receiver: Address;
}

export function storeMint(src: Mint) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(4235234258, 32);
        b_0.storeInt(src.amount, 257);
        b_0.storeAddress(src.receiver);
    };
}

export function loadMint(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 4235234258) { throw Error('Invalid prefix'); }
    let _amount = sc_0.loadIntBig(257);
    let _receiver = sc_0.loadAddress();
    return { $$type: 'Mint' as const, amount: _amount, receiver: _receiver };
}

function loadTupleMint(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _receiver = source.readAddress();
    return { $$type: 'Mint' as const, amount: _amount, receiver: _receiver };
}

function loadGetterTupleMint(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _receiver = source.readAddress();
    return { $$type: 'Mint' as const, amount: _amount, receiver: _receiver };
}

function storeTupleMint(source: Mint) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.amount);
    builder.writeAddress(source.receiver);
    return builder.build();
}

function dictValueParserMint(): DictionaryValue<Mint> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMint(src)).endCell());
        },
        parse: (src) => {
            return loadMint(src.loadRef().beginParse());
        }
    }
}

export type SampleJetton$Data = {
    $$type: 'SampleJetton$Data';
    total_supply: bigint;
    owner: Address;
    content: Cell;
    mintable: boolean;
    max_supply: bigint;
}

export function storeSampleJetton$Data(src: SampleJetton$Data) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeCoins(src.total_supply);
        b_0.storeAddress(src.owner);
        b_0.storeRef(src.content);
        b_0.storeBit(src.mintable);
        b_0.storeCoins(src.max_supply);
    };
}

export function loadSampleJetton$Data(slice: Slice) {
    let sc_0 = slice;
    let _total_supply = sc_0.loadCoins();
    let _owner = sc_0.loadAddress();
    let _content = sc_0.loadRef();
    let _mintable = sc_0.loadBit();
    let _max_supply = sc_0.loadCoins();
    return { $$type: 'SampleJetton$Data' as const, total_supply: _total_supply, owner: _owner, content: _content, mintable: _mintable, max_supply: _max_supply };
}

function loadTupleSampleJetton$Data(source: TupleReader) {
    let _total_supply = source.readBigNumber();
    let _owner = source.readAddress();
    let _content = source.readCell();
    let _mintable = source.readBoolean();
    let _max_supply = source.readBigNumber();
    return { $$type: 'SampleJetton$Data' as const, total_supply: _total_supply, owner: _owner, content: _content, mintable: _mintable, max_supply: _max_supply };
}

function loadGetterTupleSampleJetton$Data(source: TupleReader) {
    let _total_supply = source.readBigNumber();
    let _owner = source.readAddress();
    let _content = source.readCell();
    let _mintable = source.readBoolean();
    let _max_supply = source.readBigNumber();
    return { $$type: 'SampleJetton$Data' as const, total_supply: _total_supply, owner: _owner, content: _content, mintable: _mintable, max_supply: _max_supply };
}

function storeTupleSampleJetton$Data(source: SampleJetton$Data) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.total_supply);
    builder.writeAddress(source.owner);
    builder.writeCell(source.content);
    builder.writeBoolean(source.mintable);
    builder.writeNumber(source.max_supply);
    return builder.build();
}

function dictValueParserSampleJetton$Data(): DictionaryValue<SampleJetton$Data> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeSampleJetton$Data(src)).endCell());
        },
        parse: (src) => {
            return loadSampleJetton$Data(src.loadRef().beginParse());
        }
    }
}

export type MsgSubStake = {
    $$type: 'MsgSubStake';
    amount: bigint;
    stakeTime: bigint;
    minEndTime: bigint;
    info: Slice;
}

export function storeMsgSubStake(src: MsgSubStake) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(4076839881, 32);
        b_0.storeCoins(src.amount);
        b_0.storeUint(src.stakeTime, 32);
        b_0.storeUint(src.minEndTime, 32);
        b_0.storeBuilder(src.info.asBuilder());
    };
}

export function loadMsgSubStake(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 4076839881) { throw Error('Invalid prefix'); }
    let _amount = sc_0.loadCoins();
    let _stakeTime = sc_0.loadUintBig(32);
    let _minEndTime = sc_0.loadUintBig(32);
    let _info = sc_0;
    return { $$type: 'MsgSubStake' as const, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, info: _info };
}

function loadTupleMsgSubStake(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _stakeTime = source.readBigNumber();
    let _minEndTime = source.readBigNumber();
    let _info = source.readCell().asSlice();
    return { $$type: 'MsgSubStake' as const, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, info: _info };
}

function loadGetterTupleMsgSubStake(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _stakeTime = source.readBigNumber();
    let _minEndTime = source.readBigNumber();
    let _info = source.readCell().asSlice();
    return { $$type: 'MsgSubStake' as const, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, info: _info };
}

function storeTupleMsgSubStake(source: MsgSubStake) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.amount);
    builder.writeNumber(source.stakeTime);
    builder.writeNumber(source.minEndTime);
    builder.writeSlice(source.info.asCell());
    return builder.build();
}

function dictValueParserMsgSubStake(): DictionaryValue<MsgSubStake> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgSubStake(src)).endCell());
        },
        parse: (src) => {
            return loadMsgSubStake(src.loadRef().beginParse());
        }
    }
}

export type MsgStakeBack = {
    $$type: 'MsgStakeBack';
    amount: bigint;
    fromAddr: Address;
}

export function storeMsgStakeBack(src: MsgStakeBack) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(1090197672, 32);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.fromAddr);
    };
}

export function loadMsgStakeBack(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 1090197672) { throw Error('Invalid prefix'); }
    let _amount = sc_0.loadCoins();
    let _fromAddr = sc_0.loadAddress();
    return { $$type: 'MsgStakeBack' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadTupleMsgStakeBack(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _fromAddr = source.readAddress();
    return { $$type: 'MsgStakeBack' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadGetterTupleMsgStakeBack(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _fromAddr = source.readAddress();
    return { $$type: 'MsgStakeBack' as const, amount: _amount, fromAddr: _fromAddr };
}

function storeTupleMsgStakeBack(source: MsgStakeBack) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.amount);
    builder.writeAddress(source.fromAddr);
    return builder.build();
}

function dictValueParserMsgStakeBack(): DictionaryValue<MsgStakeBack> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgStakeBack(src)).endCell());
        },
        parse: (src) => {
            return loadMsgStakeBack(src.loadRef().beginParse());
        }
    }
}

export type MsgWithdraw = {
    $$type: 'MsgWithdraw';
    amount: bigint;
    fromAddr: Address;
}

export function storeMsgWithdraw(src: MsgWithdraw) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2917250058, 32);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.fromAddr);
    };
}

export function loadMsgWithdraw(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2917250058) { throw Error('Invalid prefix'); }
    let _amount = sc_0.loadCoins();
    let _fromAddr = sc_0.loadAddress();
    return { $$type: 'MsgWithdraw' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadTupleMsgWithdraw(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _fromAddr = source.readAddress();
    return { $$type: 'MsgWithdraw' as const, amount: _amount, fromAddr: _fromAddr };
}

function loadGetterTupleMsgWithdraw(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _fromAddr = source.readAddress();
    return { $$type: 'MsgWithdraw' as const, amount: _amount, fromAddr: _fromAddr };
}

function storeTupleMsgWithdraw(source: MsgWithdraw) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.amount);
    builder.writeAddress(source.fromAddr);
    return builder.build();
}

function dictValueParserMsgWithdraw(): DictionaryValue<MsgWithdraw> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgWithdraw(src)).endCell());
        },
        parse: (src) => {
            return loadMsgWithdraw(src.loadRef().beginParse());
        }
    }
}

export type MsgSetStart = {
    $$type: 'MsgSetStart';
    bStart: bigint;
    startTime: bigint;
    endTime: bigint;
    jettonWallet: Address;
}

export function storeMsgSetStart(src: MsgSetStart) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(722639466, 32);
        b_0.storeUint(src.bStart, 32);
        b_0.storeUint(src.startTime, 32);
        b_0.storeUint(src.endTime, 32);
        b_0.storeAddress(src.jettonWallet);
    };
}

export function loadMsgSetStart(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 722639466) { throw Error('Invalid prefix'); }
    let _bStart = sc_0.loadUintBig(32);
    let _startTime = sc_0.loadUintBig(32);
    let _endTime = sc_0.loadUintBig(32);
    let _jettonWallet = sc_0.loadAddress();
    return { $$type: 'MsgSetStart' as const, bStart: _bStart, startTime: _startTime, endTime: _endTime, jettonWallet: _jettonWallet };
}

function loadTupleMsgSetStart(source: TupleReader) {
    let _bStart = source.readBigNumber();
    let _startTime = source.readBigNumber();
    let _endTime = source.readBigNumber();
    let _jettonWallet = source.readAddress();
    return { $$type: 'MsgSetStart' as const, bStart: _bStart, startTime: _startTime, endTime: _endTime, jettonWallet: _jettonWallet };
}

function loadGetterTupleMsgSetStart(source: TupleReader) {
    let _bStart = source.readBigNumber();
    let _startTime = source.readBigNumber();
    let _endTime = source.readBigNumber();
    let _jettonWallet = source.readAddress();
    return { $$type: 'MsgSetStart' as const, bStart: _bStart, startTime: _startTime, endTime: _endTime, jettonWallet: _jettonWallet };
}

function storeTupleMsgSetStart(source: MsgSetStart) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.bStart);
    builder.writeNumber(source.startTime);
    builder.writeNumber(source.endTime);
    builder.writeAddress(source.jettonWallet);
    return builder.build();
}

function dictValueParserMsgSetStart(): DictionaryValue<MsgSetStart> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgSetStart(src)).endCell());
        },
        parse: (src) => {
            return loadMsgSetStart(src.loadRef().beginParse());
        }
    }
}

export type MsgSysSet = {
    $$type: 'MsgSysSet';
    bPause: boolean;
    bAllowUserWithdraw: boolean;
}

export function storeMsgSysSet(src: MsgSysSet) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2882795024, 32);
        b_0.storeBit(src.bPause);
        b_0.storeBit(src.bAllowUserWithdraw);
    };
}

export function loadMsgSysSet(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2882795024) { throw Error('Invalid prefix'); }
    let _bPause = sc_0.loadBit();
    let _bAllowUserWithdraw = sc_0.loadBit();
    return { $$type: 'MsgSysSet' as const, bPause: _bPause, bAllowUserWithdraw: _bAllowUserWithdraw };
}

function loadTupleMsgSysSet(source: TupleReader) {
    let _bPause = source.readBoolean();
    let _bAllowUserWithdraw = source.readBoolean();
    return { $$type: 'MsgSysSet' as const, bPause: _bPause, bAllowUserWithdraw: _bAllowUserWithdraw };
}

function loadGetterTupleMsgSysSet(source: TupleReader) {
    let _bPause = source.readBoolean();
    let _bAllowUserWithdraw = source.readBoolean();
    return { $$type: 'MsgSysSet' as const, bPause: _bPause, bAllowUserWithdraw: _bAllowUserWithdraw };
}

function storeTupleMsgSysSet(source: MsgSysSet) {
    let builder = new TupleBuilder();
    builder.writeBoolean(source.bPause);
    builder.writeBoolean(source.bAllowUserWithdraw);
    return builder.build();
}

function dictValueParserMsgSysSet(): DictionaryValue<MsgSysSet> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgSysSet(src)).endCell());
        },
        parse: (src) => {
            return loadMsgSysSet(src.loadRef().beginParse());
        }
    }
}

export type MsgGasSet = {
    $$type: 'MsgGasSet';
    minTonForStorage: bigint;
    gasConsumption: bigint;
}

export function storeMsgGasSet(src: MsgGasSet) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2482711856, 32);
        b_0.storeCoins(src.minTonForStorage);
        b_0.storeCoins(src.gasConsumption);
    };
}

export function loadMsgGasSet(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2482711856) { throw Error('Invalid prefix'); }
    let _minTonForStorage = sc_0.loadCoins();
    let _gasConsumption = sc_0.loadCoins();
    return { $$type: 'MsgGasSet' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadTupleMsgGasSet(source: TupleReader) {
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    return { $$type: 'MsgGasSet' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadGetterTupleMsgGasSet(source: TupleReader) {
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    return { $$type: 'MsgGasSet' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function storeTupleMsgGasSet(source: MsgGasSet) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.minTonForStorage);
    builder.writeNumber(source.gasConsumption);
    return builder.build();
}

function dictValueParserMsgGasSet(): DictionaryValue<MsgGasSet> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgGasSet(src)).endCell());
        },
        parse: (src) => {
            return loadMsgGasSet(src.loadRef().beginParse());
        }
    }
}

export type MsgGasSetSub = {
    $$type: 'MsgGasSetSub';
    addr: Address;
    minTonForStorage: bigint;
    gasConsumption: bigint;
}

export function storeMsgGasSetSub(src: MsgGasSetSub) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(277599663, 32);
        b_0.storeAddress(src.addr);
        b_0.storeCoins(src.minTonForStorage);
        b_0.storeCoins(src.gasConsumption);
    };
}

export function loadMsgGasSetSub(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 277599663) { throw Error('Invalid prefix'); }
    let _addr = sc_0.loadAddress();
    let _minTonForStorage = sc_0.loadCoins();
    let _gasConsumption = sc_0.loadCoins();
    return { $$type: 'MsgGasSetSub' as const, addr: _addr, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadTupleMsgGasSetSub(source: TupleReader) {
    let _addr = source.readAddress();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    return { $$type: 'MsgGasSetSub' as const, addr: _addr, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function loadGetterTupleMsgGasSetSub(source: TupleReader) {
    let _addr = source.readAddress();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    return { $$type: 'MsgGasSetSub' as const, addr: _addr, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption };
}

function storeTupleMsgGasSetSub(source: MsgGasSetSub) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.addr);
    builder.writeNumber(source.minTonForStorage);
    builder.writeNumber(source.gasConsumption);
    return builder.build();
}

function dictValueParserMsgGasSetSub(): DictionaryValue<MsgGasSetSub> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgGasSetSub(src)).endCell());
        },
        parse: (src) => {
            return loadMsgGasSetSub(src.loadRef().beginParse());
        }
    }
}

export type StakeData = {
    $$type: 'StakeData';
    sumNum: bigint;
    sumStakeAmount: bigint;
    lastStakeAmount: bigint;
    minStakeTime: bigint;
    bStart: boolean;
    startTime: bigint;
    endTime: bigint;
    bPause: boolean;
    minTonForStorage: bigint;
    gasConsumption: bigint;
    jettonWallet: Address;
}

export function storeStakeData(src: StakeData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(src.sumNum, 64);
        b_0.storeCoins(src.sumStakeAmount);
        b_0.storeCoins(src.lastStakeAmount);
        b_0.storeUint(src.minStakeTime, 32);
        b_0.storeBit(src.bStart);
        b_0.storeUint(src.startTime, 32);
        b_0.storeUint(src.endTime, 32);
        b_0.storeBit(src.bPause);
        b_0.storeCoins(src.minTonForStorage);
        b_0.storeCoins(src.gasConsumption);
        b_0.storeAddress(src.jettonWallet);
    };
}

export function loadStakeData(slice: Slice) {
    let sc_0 = slice;
    let _sumNum = sc_0.loadUintBig(64);
    let _sumStakeAmount = sc_0.loadCoins();
    let _lastStakeAmount = sc_0.loadCoins();
    let _minStakeTime = sc_0.loadUintBig(32);
    let _bStart = sc_0.loadBit();
    let _startTime = sc_0.loadUintBig(32);
    let _endTime = sc_0.loadUintBig(32);
    let _bPause = sc_0.loadBit();
    let _minTonForStorage = sc_0.loadCoins();
    let _gasConsumption = sc_0.loadCoins();
    let _jettonWallet = sc_0.loadAddress();
    return { $$type: 'StakeData' as const, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, minStakeTime: _minStakeTime, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, jettonWallet: _jettonWallet };
}

function loadTupleStakeData(source: TupleReader) {
    let _sumNum = source.readBigNumber();
    let _sumStakeAmount = source.readBigNumber();
    let _lastStakeAmount = source.readBigNumber();
    let _minStakeTime = source.readBigNumber();
    let _bStart = source.readBoolean();
    let _startTime = source.readBigNumber();
    let _endTime = source.readBigNumber();
    let _bPause = source.readBoolean();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _jettonWallet = source.readAddress();
    return { $$type: 'StakeData' as const, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, minStakeTime: _minStakeTime, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, jettonWallet: _jettonWallet };
}

function loadGetterTupleStakeData(source: TupleReader) {
    let _sumNum = source.readBigNumber();
    let _sumStakeAmount = source.readBigNumber();
    let _lastStakeAmount = source.readBigNumber();
    let _minStakeTime = source.readBigNumber();
    let _bStart = source.readBoolean();
    let _startTime = source.readBigNumber();
    let _endTime = source.readBigNumber();
    let _bPause = source.readBoolean();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _jettonWallet = source.readAddress();
    return { $$type: 'StakeData' as const, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, minStakeTime: _minStakeTime, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, jettonWallet: _jettonWallet };
}

function storeTupleStakeData(source: StakeData) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.sumNum);
    builder.writeNumber(source.sumStakeAmount);
    builder.writeNumber(source.lastStakeAmount);
    builder.writeNumber(source.minStakeTime);
    builder.writeBoolean(source.bStart);
    builder.writeNumber(source.startTime);
    builder.writeNumber(source.endTime);
    builder.writeBoolean(source.bPause);
    builder.writeNumber(source.minTonForStorage);
    builder.writeNumber(source.gasConsumption);
    builder.writeAddress(source.jettonWallet);
    return builder.build();
}

function dictValueParserStakeData(): DictionaryValue<StakeData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStakeData(src)).endCell());
        },
        parse: (src) => {
            return loadStakeData(src.loadRef().beginParse());
        }
    }
}

export type MsgStakeAddrWidthdwaw = {
    $$type: 'MsgStakeAddrWidthdwaw';
    amount: bigint;
    addr: Address;
}

export function storeMsgStakeAddrWidthdwaw(src: MsgStakeAddrWidthdwaw) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(4257631525, 32);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.addr);
    };
}

export function loadMsgStakeAddrWidthdwaw(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 4257631525) { throw Error('Invalid prefix'); }
    let _amount = sc_0.loadCoins();
    let _addr = sc_0.loadAddress();
    return { $$type: 'MsgStakeAddrWidthdwaw' as const, amount: _amount, addr: _addr };
}

function loadTupleMsgStakeAddrWidthdwaw(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _addr = source.readAddress();
    return { $$type: 'MsgStakeAddrWidthdwaw' as const, amount: _amount, addr: _addr };
}

function loadGetterTupleMsgStakeAddrWidthdwaw(source: TupleReader) {
    let _amount = source.readBigNumber();
    let _addr = source.readAddress();
    return { $$type: 'MsgStakeAddrWidthdwaw' as const, amount: _amount, addr: _addr };
}

function storeTupleMsgStakeAddrWidthdwaw(source: MsgStakeAddrWidthdwaw) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.amount);
    builder.writeAddress(source.addr);
    return builder.build();
}

function dictValueParserMsgStakeAddrWidthdwaw(): DictionaryValue<MsgStakeAddrWidthdwaw> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgStakeAddrWidthdwaw(src)).endCell());
        },
        parse: (src) => {
            return loadMsgStakeAddrWidthdwaw(src.loadRef().beginParse());
        }
    }
}

export type MsgStakeAddrDel = {
    $$type: 'MsgStakeAddrDel';
    addr: Address;
}

export function storeMsgStakeAddrDel(src: MsgStakeAddrDel) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(649170051, 32);
        b_0.storeAddress(src.addr);
    };
}

export function loadMsgStakeAddrDel(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 649170051) { throw Error('Invalid prefix'); }
    let _addr = sc_0.loadAddress();
    return { $$type: 'MsgStakeAddrDel' as const, addr: _addr };
}

function loadTupleMsgStakeAddrDel(source: TupleReader) {
    let _addr = source.readAddress();
    return { $$type: 'MsgStakeAddrDel' as const, addr: _addr };
}

function loadGetterTupleMsgStakeAddrDel(source: TupleReader) {
    let _addr = source.readAddress();
    return { $$type: 'MsgStakeAddrDel' as const, addr: _addr };
}

function storeTupleMsgStakeAddrDel(source: MsgStakeAddrDel) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.addr);
    return builder.build();
}

function dictValueParserMsgStakeAddrDel(): DictionaryValue<MsgStakeAddrDel> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgStakeAddrDel(src)).endCell());
        },
        parse: (src) => {
            return loadMsgStakeAddrDel(src.loadRef().beginParse());
        }
    }
}

export type MsgSubStakeAddrDel = {
    $$type: 'MsgSubStakeAddrDel';
    addr: Address;
}

export function storeMsgSubStakeAddrDel(src: MsgSubStakeAddrDel) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(3160517852, 32);
        b_0.storeAddress(src.addr);
    };
}

export function loadMsgSubStakeAddrDel(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 3160517852) { throw Error('Invalid prefix'); }
    let _addr = sc_0.loadAddress();
    return { $$type: 'MsgSubStakeAddrDel' as const, addr: _addr };
}

function loadTupleMsgSubStakeAddrDel(source: TupleReader) {
    let _addr = source.readAddress();
    return { $$type: 'MsgSubStakeAddrDel' as const, addr: _addr };
}

function loadGetterTupleMsgSubStakeAddrDel(source: TupleReader) {
    let _addr = source.readAddress();
    return { $$type: 'MsgSubStakeAddrDel' as const, addr: _addr };
}

function storeTupleMsgSubStakeAddrDel(source: MsgSubStakeAddrDel) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.addr);
    return builder.build();
}

function dictValueParserMsgSubStakeAddrDel(): DictionaryValue<MsgSubStakeAddrDel> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeMsgSubStakeAddrDel(src)).endCell());
        },
        parse: (src) => {
            return loadMsgSubStakeAddrDel(src.loadRef().beginParse());
        }
    }
}

export type StakeJettonContract$Data = {
    $$type: 'StakeJettonContract$Data';
    defId: bigint;
    owner: Address;
    jettonWallet: Address | null;
    minTonForStorage: bigint;
    gasConsumption: bigint;
    sumNum: bigint;
    sumStakeAmount: bigint;
    lastStakeAmount: bigint;
    bStart: boolean;
    startTime: bigint;
    endTime: bigint;
    bPause: boolean;
}

export function storeStakeJettonContract$Data(src: StakeJettonContract$Data) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.defId, 257);
        b_0.storeAddress(src.owner);
        b_0.storeAddress(src.jettonWallet);
        let b_1 = new Builder();
        b_1.storeInt(src.minTonForStorage, 257);
        b_1.storeInt(src.gasConsumption, 257);
        b_1.storeUint(src.sumNum, 64);
        b_1.storeCoins(src.sumStakeAmount);
        b_1.storeCoins(src.lastStakeAmount);
        b_1.storeBit(src.bStart);
        b_1.storeUint(src.startTime, 32);
        b_1.storeUint(src.endTime, 32);
        b_1.storeBit(src.bPause);
        b_0.storeRef(b_1.endCell());
    };
}

export function loadStakeJettonContract$Data(slice: Slice) {
    let sc_0 = slice;
    let _defId = sc_0.loadIntBig(257);
    let _owner = sc_0.loadAddress();
    let _jettonWallet = sc_0.loadMaybeAddress();
    let sc_1 = sc_0.loadRef().beginParse();
    let _minTonForStorage = sc_1.loadIntBig(257);
    let _gasConsumption = sc_1.loadIntBig(257);
    let _sumNum = sc_1.loadUintBig(64);
    let _sumStakeAmount = sc_1.loadCoins();
    let _lastStakeAmount = sc_1.loadCoins();
    let _bStart = sc_1.loadBit();
    let _startTime = sc_1.loadUintBig(32);
    let _endTime = sc_1.loadUintBig(32);
    let _bPause = sc_1.loadBit();
    return { $$type: 'StakeJettonContract$Data' as const, defId: _defId, owner: _owner, jettonWallet: _jettonWallet, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause };
}

function loadTupleStakeJettonContract$Data(source: TupleReader) {
    let _defId = source.readBigNumber();
    let _owner = source.readAddress();
    let _jettonWallet = source.readAddressOpt();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _sumNum = source.readBigNumber();
    let _sumStakeAmount = source.readBigNumber();
    let _lastStakeAmount = source.readBigNumber();
    let _bStart = source.readBoolean();
    let _startTime = source.readBigNumber();
    let _endTime = source.readBigNumber();
    let _bPause = source.readBoolean();
    return { $$type: 'StakeJettonContract$Data' as const, defId: _defId, owner: _owner, jettonWallet: _jettonWallet, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause };
}

function loadGetterTupleStakeJettonContract$Data(source: TupleReader) {
    let _defId = source.readBigNumber();
    let _owner = source.readAddress();
    let _jettonWallet = source.readAddressOpt();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _sumNum = source.readBigNumber();
    let _sumStakeAmount = source.readBigNumber();
    let _lastStakeAmount = source.readBigNumber();
    let _bStart = source.readBoolean();
    let _startTime = source.readBigNumber();
    let _endTime = source.readBigNumber();
    let _bPause = source.readBoolean();
    return { $$type: 'StakeJettonContract$Data' as const, defId: _defId, owner: _owner, jettonWallet: _jettonWallet, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, sumNum: _sumNum, sumStakeAmount: _sumStakeAmount, lastStakeAmount: _lastStakeAmount, bStart: _bStart, startTime: _startTime, endTime: _endTime, bPause: _bPause };
}

function storeTupleStakeJettonContract$Data(source: StakeJettonContract$Data) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.defId);
    builder.writeAddress(source.owner);
    builder.writeAddress(source.jettonWallet);
    builder.writeNumber(source.minTonForStorage);
    builder.writeNumber(source.gasConsumption);
    builder.writeNumber(source.sumNum);
    builder.writeNumber(source.sumStakeAmount);
    builder.writeNumber(source.lastStakeAmount);
    builder.writeBoolean(source.bStart);
    builder.writeNumber(source.startTime);
    builder.writeNumber(source.endTime);
    builder.writeBoolean(source.bPause);
    return builder.build();
}

function dictValueParserStakeJettonContract$Data(): DictionaryValue<StakeJettonContract$Data> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStakeJettonContract$Data(src)).endCell());
        },
        parse: (src) => {
            return loadStakeJettonContract$Data(src.loadRef().beginParse());
        }
    }
}

export type StakeDataAddress = {
    $$type: 'StakeDataAddress';
    stakeAddress: Address;
    owner: Address;
    amount: bigint;
    stakeTime: bigint;
    minEndTime: bigint;
    bStake: boolean;
    bExit: boolean;
    minTonForStorage: bigint;
    gasConsumption: bigint;
    info: Slice;
}

export function storeStakeDataAddress(src: StakeDataAddress) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeAddress(src.stakeAddress);
        b_0.storeAddress(src.owner);
        b_0.storeCoins(src.amount);
        b_0.storeUint(src.stakeTime, 32);
        b_0.storeUint(src.minEndTime, 32);
        b_0.storeBit(src.bStake);
        b_0.storeBit(src.bExit);
        b_0.storeCoins(src.minTonForStorage);
        b_0.storeCoins(src.gasConsumption);
        b_0.storeBuilder(src.info.asBuilder());
    };
}

export function loadStakeDataAddress(slice: Slice) {
    let sc_0 = slice;
    let _stakeAddress = sc_0.loadAddress();
    let _owner = sc_0.loadAddress();
    let _amount = sc_0.loadCoins();
    let _stakeTime = sc_0.loadUintBig(32);
    let _minEndTime = sc_0.loadUintBig(32);
    let _bStake = sc_0.loadBit();
    let _bExit = sc_0.loadBit();
    let _minTonForStorage = sc_0.loadCoins();
    let _gasConsumption = sc_0.loadCoins();
    let _info = sc_0;
    return { $$type: 'StakeDataAddress' as const, stakeAddress: _stakeAddress, owner: _owner, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, info: _info };
}

function loadTupleStakeDataAddress(source: TupleReader) {
    let _stakeAddress = source.readAddress();
    let _owner = source.readAddress();
    let _amount = source.readBigNumber();
    let _stakeTime = source.readBigNumber();
    let _minEndTime = source.readBigNumber();
    let _bStake = source.readBoolean();
    let _bExit = source.readBoolean();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _info = source.readCell().asSlice();
    return { $$type: 'StakeDataAddress' as const, stakeAddress: _stakeAddress, owner: _owner, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, info: _info };
}

function loadGetterTupleStakeDataAddress(source: TupleReader) {
    let _stakeAddress = source.readAddress();
    let _owner = source.readAddress();
    let _amount = source.readBigNumber();
    let _stakeTime = source.readBigNumber();
    let _minEndTime = source.readBigNumber();
    let _bStake = source.readBoolean();
    let _bExit = source.readBoolean();
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _info = source.readCell().asSlice();
    return { $$type: 'StakeDataAddress' as const, stakeAddress: _stakeAddress, owner: _owner, amount: _amount, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, info: _info };
}

function storeTupleStakeDataAddress(source: StakeDataAddress) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.stakeAddress);
    builder.writeAddress(source.owner);
    builder.writeNumber(source.amount);
    builder.writeNumber(source.stakeTime);
    builder.writeNumber(source.minEndTime);
    builder.writeBoolean(source.bStake);
    builder.writeBoolean(source.bExit);
    builder.writeNumber(source.minTonForStorage);
    builder.writeNumber(source.gasConsumption);
    builder.writeSlice(source.info.asCell());
    return builder.build();
}

function dictValueParserStakeDataAddress(): DictionaryValue<StakeDataAddress> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStakeDataAddress(src)).endCell());
        },
        parse: (src) => {
            return loadStakeDataAddress(src.loadRef().beginParse());
        }
    }
}

export type StakeJettonSubContract$Data = {
    $$type: 'StakeJettonSubContract$Data';
    minTonForStorage: bigint;
    gasConsumption: bigint;
    amount: bigint;
    owner: Address;
    master: Address;
    stakeTime: bigint;
    minEndTime: bigint;
    bStake: boolean;
    bExit: boolean;
    info: Slice;
}

export function storeStakeJettonSubContract$Data(src: StakeJettonSubContract$Data) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.minTonForStorage, 257);
        b_0.storeInt(src.gasConsumption, 257);
        b_0.storeCoins(src.amount);
        b_0.storeAddress(src.owner);
        let b_1 = new Builder();
        b_1.storeAddress(src.master);
        b_1.storeUint(src.stakeTime, 32);
        b_1.storeUint(src.minEndTime, 32);
        b_1.storeBit(src.bStake);
        b_1.storeBit(src.bExit);
        b_1.storeBuilder(src.info.asBuilder());
        b_0.storeRef(b_1.endCell());
    };
}

export function loadStakeJettonSubContract$Data(slice: Slice) {
    let sc_0 = slice;
    let _minTonForStorage = sc_0.loadIntBig(257);
    let _gasConsumption = sc_0.loadIntBig(257);
    let _amount = sc_0.loadCoins();
    let _owner = sc_0.loadAddress();
    let sc_1 = sc_0.loadRef().beginParse();
    let _master = sc_1.loadAddress();
    let _stakeTime = sc_1.loadUintBig(32);
    let _minEndTime = sc_1.loadUintBig(32);
    let _bStake = sc_1.loadBit();
    let _bExit = sc_1.loadBit();
    let _info = sc_1;
    return { $$type: 'StakeJettonSubContract$Data' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, amount: _amount, owner: _owner, master: _master, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, info: _info };
}

function loadTupleStakeJettonSubContract$Data(source: TupleReader) {
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _owner = source.readAddress();
    let _master = source.readAddress();
    let _stakeTime = source.readBigNumber();
    let _minEndTime = source.readBigNumber();
    let _bStake = source.readBoolean();
    let _bExit = source.readBoolean();
    let _info = source.readCell().asSlice();
    return { $$type: 'StakeJettonSubContract$Data' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, amount: _amount, owner: _owner, master: _master, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, info: _info };
}

function loadGetterTupleStakeJettonSubContract$Data(source: TupleReader) {
    let _minTonForStorage = source.readBigNumber();
    let _gasConsumption = source.readBigNumber();
    let _amount = source.readBigNumber();
    let _owner = source.readAddress();
    let _master = source.readAddress();
    let _stakeTime = source.readBigNumber();
    let _minEndTime = source.readBigNumber();
    let _bStake = source.readBoolean();
    let _bExit = source.readBoolean();
    let _info = source.readCell().asSlice();
    return { $$type: 'StakeJettonSubContract$Data' as const, minTonForStorage: _minTonForStorage, gasConsumption: _gasConsumption, amount: _amount, owner: _owner, master: _master, stakeTime: _stakeTime, minEndTime: _minEndTime, bStake: _bStake, bExit: _bExit, info: _info };
}

function storeTupleStakeJettonSubContract$Data(source: StakeJettonSubContract$Data) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.minTonForStorage);
    builder.writeNumber(source.gasConsumption);
    builder.writeNumber(source.amount);
    builder.writeAddress(source.owner);
    builder.writeAddress(source.master);
    builder.writeNumber(source.stakeTime);
    builder.writeNumber(source.minEndTime);
    builder.writeBoolean(source.bStake);
    builder.writeBoolean(source.bExit);
    builder.writeSlice(source.info.asCell());
    return builder.build();
}

function dictValueParserStakeJettonSubContract$Data(): DictionaryValue<StakeJettonSubContract$Data> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStakeJettonSubContract$Data(src)).endCell());
        },
        parse: (src) => {
            return loadStakeJettonSubContract$Data(src.loadRef().beginParse());
        }
    }
}

 type SampleJetton_init_args = {
    $$type: 'SampleJetton_init_args';
    owner: Address;
    content: Cell;
    max_supply: bigint;
}

function initSampleJetton_init_args(src: SampleJetton_init_args) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeAddress(src.owner);
        b_0.storeRef(src.content);
        b_0.storeInt(src.max_supply, 257);
    };
}

async function SampleJetton_init(owner: Address, content: Cell, max_supply: bigint) {
    const __code = Cell.fromBase64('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');
    const __system = Cell.fromBase64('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');
    let builder = beginCell();
    builder.storeRef(__system);
    builder.storeUint(0, 1);
    initSampleJetton_init_args({ $$type: 'SampleJetton_init_args', owner, content, max_supply })(builder);
    const __data = builder.endCell();
    return { code: __code, data: __data };
}

const SampleJetton_errors: { [key: number]: { message: string } } = {
    2: { message: `Stack underflow` },
    3: { message: `Stack overflow` },
    4: { message: `Integer overflow` },
    5: { message: `Integer out of expected range` },
    6: { message: `Invalid opcode` },
    7: { message: `Type check error` },
    8: { message: `Cell overflow` },
    9: { message: `Cell underflow` },
    10: { message: `Dictionary error` },
    11: { message: `'Unknown' error` },
    12: { message: `Fatal error` },
    13: { message: `Out of gas error` },
    14: { message: `Virtualization error` },
    32: { message: `Action list is invalid` },
    33: { message: `Action list is too long` },
    34: { message: `Action is invalid or not supported` },
    35: { message: `Invalid source address in outbound message` },
    36: { message: `Invalid destination address in outbound message` },
    37: { message: `Not enough TON` },
    38: { message: `Not enough extra-currencies` },
    39: { message: `Outbound message does not fit into a cell after rewriting` },
    40: { message: `Cannot process a message` },
    41: { message: `Library reference is null` },
    42: { message: `Library change action error` },
    43: { message: `Exceeded maximum number of cells in the library or the maximum depth of the Merkle tree` },
    50: { message: `Account state size exceeded limits` },
    128: { message: `Null reference exception` },
    129: { message: `Invalid serialization prefix` },
    130: { message: `Invalid incoming message` },
    131: { message: `Constraints error` },
    132: { message: `Access denied` },
    133: { message: `Contract stopped` },
    134: { message: `Invalid argument` },
    135: { message: `Code of a contract was not found` },
    136: { message: `Invalid address` },
    137: { message: `Masterchain support is not enabled for this contract` },
    3688: { message: `Not mintable` },
    4429: { message: `Invalid sender` },
    7088: { message: `not exit` },
    12241: { message: `Max supply exceeded` },
    14009: { message: `wrong jetton wallet` },
    14534: { message: `Not owner` },
    16059: { message: `Invalid value` },
    18668: { message: `Can't Mint Anymore` },
    23951: { message: `Insufficient gas` },
    27294: { message: `not end!` },
    37670: { message: `already end` },
    41067: { message: `paused` },
    42708: { message: `Invalid sender!` },
    43422: { message: `Invalid value - Burn` },
    54649: { message: `need start` },
    57218: { message: `not enough value` },
    62972: { message: `Invalid balance` },
}

const SampleJetton_types: ABIType[] = [
    {"name":"StateInit","header":null,"fields":[{"name":"code","type":{"kind":"simple","type":"cell","optional":false}},{"name":"data","type":{"kind":"simple","type":"cell","optional":false}}]},
    {"name":"StdAddress","header":null,"fields":[{"name":"workchain","type":{"kind":"simple","type":"int","optional":false,"format":8}},{"name":"address","type":{"kind":"simple","type":"uint","optional":false,"format":256}}]},
    {"name":"VarAddress","header":null,"fields":[{"name":"workchain","type":{"kind":"simple","type":"int","optional":false,"format":32}},{"name":"address","type":{"kind":"simple","type":"slice","optional":false}}]},
    {"name":"Context","header":null,"fields":[{"name":"bounced","type":{"kind":"simple","type":"bool","optional":false}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"value","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"raw","type":{"kind":"simple","type":"slice","optional":false}}]},
    {"name":"SendParameters","header":null,"fields":[{"name":"bounce","type":{"kind":"simple","type":"bool","optional":false}},{"name":"to","type":{"kind":"simple","type":"address","optional":false}},{"name":"value","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mode","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"body","type":{"kind":"simple","type":"cell","optional":true}},{"name":"code","type":{"kind":"simple","type":"cell","optional":true}},{"name":"data","type":{"kind":"simple","type":"cell","optional":true}}]},
    {"name":"Deploy","header":2490013878,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
    {"name":"DeployOk","header":2952335191,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
    {"name":"FactoryDeploy","header":1829761339,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"cashback","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"ChangeOwner","header":2174598809,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"newOwner","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"ChangeOwnerOk","header":846932810,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"newOwner","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"JettonDefaultWallet$Data","header":null,"fields":[{"name":"balance","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"master","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"JettonData","header":null,"fields":[{"name":"total_supply","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"content","type":{"kind":"simple","type":"cell","optional":false}},{"name":"wallet_code","type":{"kind":"simple","type":"cell","optional":false}}]},
    {"name":"JettonWalletData","header":null,"fields":[{"name":"balance","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"master","type":{"kind":"simple","type":"address","optional":false}},{"name":"code","type":{"kind":"simple","type":"cell","optional":false}}]},
    {"name":"TokenTransfer","header":260734629,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}},{"name":"custom_payload","type":{"kind":"simple","type":"cell","optional":true}},{"name":"forward_ton_amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"forward_payload","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
    {"name":"TokenTransferInternal","header":395134233,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"from","type":{"kind":"simple","type":"address","optional":false}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}},{"name":"forward_ton_amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"forward_payload","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
    {"name":"TokenNotification","header":1935855772,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"from","type":{"kind":"simple","type":"address","optional":false}},{"name":"forward_payload","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
    {"name":"TokenBurn","header":1499400124,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}},{"name":"custom_payload","type":{"kind":"simple","type":"cell","optional":true}}]},
    {"name":"TokenBurnNotification","header":2078119902,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"response_destination","type":{"kind":"simple","type":"address","optional":true}}]},
    {"name":"TokenExcesses","header":3576854235,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
    {"name":"TokenUpdateContent","header":2937889386,"fields":[{"name":"content","type":{"kind":"simple","type":"cell","optional":false}}]},
    {"name":"ProvideWalletAddress","header":745978227,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"owner_address","type":{"kind":"simple","type":"address","optional":false}},{"name":"include_address","type":{"kind":"simple","type":"bool","optional":false}}]},
    {"name":"TakeWalletAddress","header":3513996288,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"wallet_address","type":{"kind":"simple","type":"address","optional":false}},{"name":"owner_address","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
    {"name":"Mint","header":4235234258,"fields":[{"name":"amount","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"receiver","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"SampleJetton$Data","header":null,"fields":[{"name":"total_supply","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"content","type":{"kind":"simple","type":"cell","optional":false}},{"name":"mintable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"max_supply","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}}]},
    {"name":"MsgSubStake","header":4076839881,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"stakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"minEndTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"info","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
    {"name":"MsgStakeBack","header":1090197672,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"fromAddr","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"MsgWithdraw","header":2917250058,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"fromAddr","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"MsgSetStart","header":722639466,"fields":[{"name":"bStart","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"startTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"endTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"jettonWallet","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"MsgSysSet","header":2882795024,"fields":[{"name":"bPause","type":{"kind":"simple","type":"bool","optional":false}},{"name":"bAllowUserWithdraw","type":{"kind":"simple","type":"bool","optional":false}}]},
    {"name":"MsgGasSet","header":2482711856,"fields":[{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}}]},
    {"name":"MsgGasSetSub","header":277599663,"fields":[{"name":"addr","type":{"kind":"simple","type":"address","optional":false}},{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}}]},
    {"name":"StakeData","header":null,"fields":[{"name":"sumNum","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"sumStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"lastStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"minStakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bStart","type":{"kind":"simple","type":"bool","optional":false}},{"name":"startTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"endTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bPause","type":{"kind":"simple","type":"bool","optional":false}},{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"jettonWallet","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"MsgStakeAddrWidthdwaw","header":4257631525,"fields":[{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"addr","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"MsgStakeAddrDel","header":649170051,"fields":[{"name":"addr","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"MsgSubStakeAddrDel","header":3160517852,"fields":[{"name":"addr","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"StakeJettonContract$Data","header":null,"fields":[{"name":"defId","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"jettonWallet","type":{"kind":"simple","type":"address","optional":true}},{"name":"minTonForStorage","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"gasConsumption","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"sumNum","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"sumStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"lastStakeAmount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"bStart","type":{"kind":"simple","type":"bool","optional":false}},{"name":"startTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"endTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bPause","type":{"kind":"simple","type":"bool","optional":false}}]},
    {"name":"StakeDataAddress","header":null,"fields":[{"name":"stakeAddress","type":{"kind":"simple","type":"address","optional":false}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"stakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"minEndTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bStake","type":{"kind":"simple","type":"bool","optional":false}},{"name":"bExit","type":{"kind":"simple","type":"bool","optional":false}},{"name":"minTonForStorage","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"gasConsumption","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"info","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
    {"name":"StakeJettonSubContract$Data","header":null,"fields":[{"name":"minTonForStorage","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"gasConsumption","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"amount","type":{"kind":"simple","type":"uint","optional":false,"format":"coins"}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"master","type":{"kind":"simple","type":"address","optional":false}},{"name":"stakeTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"minEndTime","type":{"kind":"simple","type":"uint","optional":false,"format":32}},{"name":"bStake","type":{"kind":"simple","type":"bool","optional":false}},{"name":"bExit","type":{"kind":"simple","type":"bool","optional":false}},{"name":"info","type":{"kind":"simple","type":"slice","optional":false,"format":"remainder"}}]},
]

const SampleJetton_getters: ABIGetter[] = [
    {"name":"get_jetton_data","arguments":[],"returnType":{"kind":"simple","type":"JettonData","optional":false}},
    {"name":"get_wallet_address","arguments":[{"name":"owner","type":{"kind":"simple","type":"address","optional":false}}],"returnType":{"kind":"simple","type":"address","optional":false}},
    {"name":"owner","arguments":[],"returnType":{"kind":"simple","type":"address","optional":false}},
]

export const SampleJetton_getterMapping: { [key: string]: string } = {
    'get_jetton_data': 'getGetJettonData',
    'get_wallet_address': 'getGetWalletAddress',
    'owner': 'getOwner',
}

const SampleJetton_receivers: ABIReceiver[] = [
    {"receiver":"internal","message":{"kind":"typed","type":"Mint"}},
    {"receiver":"internal","message":{"kind":"empty"}},
    {"receiver":"internal","message":{"kind":"text","text":"Mint: 100"}},
    {"receiver":"internal","message":{"kind":"text","text":"Owner: MintClose"}},
    {"receiver":"internal","message":{"kind":"typed","type":"TokenUpdateContent"}},
    {"receiver":"internal","message":{"kind":"typed","type":"TokenBurnNotification"}},
    {"receiver":"internal","message":{"kind":"typed","type":"ProvideWalletAddress"}},
    {"receiver":"internal","message":{"kind":"typed","type":"Deploy"}},
]

export class SampleJetton implements Contract {
    
    static async init(owner: Address, content: Cell, max_supply: bigint) {
        return await SampleJetton_init(owner, content, max_supply);
    }
    
    static async fromInit(owner: Address, content: Cell, max_supply: bigint) {
        const init = await SampleJetton_init(owner, content, max_supply);
        const address = contractAddress(0, init);
        return new SampleJetton(address, init);
    }
    
    static fromAddress(address: Address) {
        return new SampleJetton(address);
    }
    
    readonly address: Address; 
    readonly init?: { code: Cell, data: Cell };
    readonly abi: ContractABI = {
        types:  SampleJetton_types,
        getters: SampleJetton_getters,
        receivers: SampleJetton_receivers,
        errors: SampleJetton_errors,
    };
    
    private constructor(address: Address, init?: { code: Cell, data: Cell }) {
        this.address = address;
        this.init = init;
    }
    
    async send(provider: ContractProvider, via: Sender, args: { value: bigint, bounce?: boolean| null | undefined }, message: Mint | null | 'Mint: 100' | 'Owner: MintClose' | TokenUpdateContent | TokenBurnNotification | ProvideWalletAddress | Deploy) {
        
        let body: Cell | null = null;
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'Mint') {
            body = beginCell().store(storeMint(message)).endCell();
        }
        if (message === null) {
            body = new Cell();
        }
        if (message === 'Mint: 100') {
            body = beginCell().storeUint(0, 32).storeStringTail(message).endCell();
        }
        if (message === 'Owner: MintClose') {
            body = beginCell().storeUint(0, 32).storeStringTail(message).endCell();
        }
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'TokenUpdateContent') {
            body = beginCell().store(storeTokenUpdateContent(message)).endCell();
        }
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'TokenBurnNotification') {
            body = beginCell().store(storeTokenBurnNotification(message)).endCell();
        }
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'ProvideWalletAddress') {
            body = beginCell().store(storeProvideWalletAddress(message)).endCell();
        }
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'Deploy') {
            body = beginCell().store(storeDeploy(message)).endCell();
        }
        if (body === null) { throw new Error('Invalid message type'); }
        
        await provider.internal(via, { ...args, body: body });
        
    }
    
    async getGetJettonData(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('get_jetton_data', builder.build())).stack;
        const result = loadGetterTupleJettonData(source);
        return result;
    }
    
    async getGetWalletAddress(provider: ContractProvider, owner: Address) {
        let builder = new TupleBuilder();
        builder.writeAddress(owner);
        let source = (await provider.get('get_wallet_address', builder.build())).stack;
        let result = source.readAddress();
        return result;
    }
    
    async getOwner(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('owner', builder.build())).stack;
        let result = source.readAddress();
        return result;
    }
    
}