<script setup lang="ts">
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
  Menu,
  MenuContent,
  MenuItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@ui-sdk/vue"
import { onMounted, shallowRef } from "vue"

const colors = ["Red", "Green", "Blue"]
const outer = shallowRef<HTMLElement>()
onMounted(() => {
  outer.value = document.querySelector<HTMLElement>(
    "[data-testid=container-frame]"
  )!
})
</script>

<template>
  <div class="fixture">
    <button>Before</button>
    <div data-testid="frame" class="frame">
      <div class="row">
        <Menu>
          <MenuTrigger>Edit</MenuTrigger>
          <MenuContent inline class="popup">
            <MenuItem value="undo" class="item">Undo</MenuItem>
            <MenuSub>
              <MenuSubTrigger class="item">Find</MenuSubTrigger>
              <MenuSubContent class="popup">
                <MenuItem value="find" class="item">Find next</MenuItem>
              </MenuSubContent>
            </MenuSub>
          </MenuContent>
        </Menu>
        <Select default-value="Red">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent inline class="popup" :align-item-with-trigger="false">
            <SelectItem
              v-for="color in colors"
              :key="color"
              :value="color"
              class="item"
              >{{ color }}</SelectItem
            >
          </SelectContent>
        </Select>
        <Combobox>
          <ComboboxInput aria-label="Color" />
          <ComboboxContent inline class="popup">
            <ComboboxList>
              <ComboboxItem
                v-for="color in colors"
                :key="color"
                :value="color"
                class="item"
                >{{ color }}</ComboboxItem
              >
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Autocomplete>
          <AutocompleteInput aria-label="Search" />
          <AutocompleteContent inline class="popup">
            <AutocompleteList>
              <AutocompleteItem
                v-for="color in colors"
                :key="color"
                :value="color"
                class="item"
                >{{ color }}</AutocompleteItem
              >
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <Tooltip>
          <TooltipTrigger>Hint</TooltipTrigger>
          <TooltipContent inline class="popup">Tip text</TooltipContent>
        </Tooltip>
        <Popover>
          <PopoverTrigger>Panel</PopoverTrigger>
          <PopoverContent inline class="popup">Panel text</PopoverContent>
        </Popover>
      </div>
      <div class="row">
        <DatePicker default-value="2026-10-16">
          <DatePickerInput aria-label="Due date" />
          <DatePickerTrigger>Pick date</DatePickerTrigger>
          <DatePickerContent inline class="popup">
            <CalendarPrevious>Previous</CalendarPrevious>
            <CalendarHeading />
            <CalendarNext>Next</CalendarNext>
            <CalendarGrid>
              <CalendarWeekdays v-slot="{ index }">
                <CalendarWeekday :index="index" />
              </CalendarWeekdays>
              <CalendarWeeks v-slot="{ cell }">
                <CalendarDay :value="cell.date" />
              </CalendarWeeks>
            </CalendarGrid>
          </DatePickerContent>
        </DatePicker>
      </div>
      <div class="row bottom">
        <Select default-value="Red">
          <SelectTrigger data-testid="bottom-select"
            ><SelectValue
          /></SelectTrigger>
          <SelectContent inline class="popup" :align-item-with-trigger="false">
            <SelectItem
              v-for="color in colors"
              :key="color"
              :value="color"
              class="item"
              >{{ color }}</SelectItem
            >
          </SelectContent>
        </Select>
      </div>
    </div>
    <div data-testid="container-frame" class="frame small">
      <div class="narrow">
        <Menu>
          <MenuTrigger>Actions</MenuTrigger>
          <MenuContent inline :container="outer" class="popup">
            <MenuItem value="rename" class="item"
              >Rename the whole thing</MenuItem
            >
          </MenuContent>
        </Menu>
      </div>
    </div>
  </div>
</template>

<style>
.frame {
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  width: 420px;
  height: 300px;
  margin: 60px 0 0 220px;
  border: 2px solid #888;
}

.frame .row {
  display: flex;
  gap: 8px;
  padding: 8px;
}

.frame:not(.small) {
  display: flex;
  flex-direction: column;
}

.frame .bottom {
  margin-top: auto;
  align-self: flex-end;
}

.frame.small {
  height: 120px;
  overflow: visible;
  contain: layout paint;
  margin-top: 16px;
}

.frame .narrow {
  position: relative;
  width: 90px;
  padding: 8px;
}

.frame .popup {
  z-index: 10;
  background: #fff;
  border: 1px solid #888;
  padding: 4px;
  max-height: var(--available-height);
  overflow: auto;
}

.frame .item {
  display: block;
  padding: 2px 6px;
}
</style>
